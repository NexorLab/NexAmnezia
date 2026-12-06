import test from "node:test";
import assert from "node:assert/strict";
import worker from "../worker.js";

const validPublicKey = Buffer.alloc(32, 7).toString("base64");

function makeRequest(path, options = {}) {
    const init = {
        method: options.method || "GET",
        headers: options.headers || {},
    };

    if (options.body !== undefined) {
        init.body = options.body;
    }

    return new Request(`https://nexamnezia.test${path}`, init);
}

function makeLimiter(success = true) {
    const calls = [];

    return {
        calls,
        async limit({ key }) {
            calls.push(key);
            return { success };
        },
    };
}

test("GET / returns Worker health information", async () => {
    const response = await worker.fetch(
        makeRequest("/")
    );

    assert.equal(response.status, 200);

    const data = await response.json();
    assert.equal(data.ok, true);
    assert.equal(data.service, "NexAmnezia API");
});

test("OPTIONS returns CORS preflight response", async () => {
    const response = await worker.fetch(
        makeRequest("/", { method: "OPTIONS" })
    );

    assert.equal(response.status, 204);
    assert.equal(response.headers.get("Access-Control-Allow-Origin"), "*");
});

test("POST /test accepts a valid public key without upstream calls", async () => {
    const originalFetch = globalThis.fetch;
    let upstreamCalls = 0;

    globalThis.fetch = async () => {
        upstreamCalls++;
        throw new Error("Unexpected upstream request");
    };

    try {
        const response = await worker.fetch(
            makeRequest("/test", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ publicKey: validPublicKey }),
            })
        );

        assert.equal(response.status, 200);

        const data = await response.json();
        assert.equal(data.ok, true);
        assert.equal(data.test, true);
        assert.equal(data.received.publicKeyLength, 44);
        assert.equal(upstreamCalls, 0);
    } finally {
        globalThis.fetch = originalFetch;
    }
});

test("POST /test rejects an invalid public key", async () => {
    const response = await worker.fetch(
        makeRequest("/test", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ publicKey: "invalid" }),
        })
    );

    assert.equal(response.status, 400);
});

test("POST /test rejects request bodies larger than 1024 bytes", async () => {
    const response = await worker.fetch(
        makeRequest("/test", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                publicKey: validPublicKey,
                padding: "x".repeat(1100),
            }),
        })
    );

    assert.equal(response.status, 413);

    const data = await response.json();
    assert.equal(data.code, "REQUEST_BODY_TOO_LARGE");
});

test("POST /warp applies rate limiting before parsing the body", async () => {
    const limiter = makeLimiter(false);

    const response = await worker.fetch(
        makeRequest("/warp", {
            method: "POST",
            headers: {
                "Content-Type": "text/plain",
                "CF-Connecting-IP": "203.0.113.10",
            },
            body: "not-json",
        }),
        { WARP_REGISTRATION_LIMITER: limiter }
    );

    assert.equal(response.status, 429);
    assert.equal(response.headers.get("Retry-After"), "60");
    assert.deepEqual(limiter.calls, ["203.0.113.10"]);

    const data = await response.json();
    assert.equal(data.code, "CLIENT_RATE_LIMITED");
});

test("POST /warp consumes a rate-limit check before rejecting invalid JSON", async () => {
    const limiter = makeLimiter(true);

    const response = await worker.fetch(
        makeRequest("/warp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "CF-Connecting-IP": "203.0.113.11",
            },
            body: "{invalid",
        }),
        { WARP_REGISTRATION_LIMITER: limiter }
    );

    assert.equal(response.status, 400);
    assert.deepEqual(limiter.calls, ["203.0.113.11"]);
});

test("POST /warp rejects requests when the rate limiter is missing", async () => {
    const response = await worker.fetch(
        makeRequest("/warp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ publicKey: validPublicKey }),
        }),
        {}
    );

    assert.equal(response.status, 503);

    const data = await response.json();
    assert.equal(data.code, "RATE_LIMITER_NOT_CONFIGURED");
});

test("POST /warp returns required configuration without exposing registration tokens", async () => {
    const originalFetch = globalThis.fetch;
    const upstreamCalls = [];
    const limiter = makeLimiter(true);

    globalThis.fetch = async (url, options) => {
        upstreamCalls.push({
            url: String(url),
            options,
        });

        if (String(url).endsWith("/reg")) {
            return new Response(JSON.stringify({
                result: {
                    id: "test-registration",
                    token: "secret-registration-token",
                },
            }), {
                status: 200,
                headers: { "Content-Type": "application/json" },
            });
        }

        return new Response(JSON.stringify({
            result: {
                config: {
                    client_id: "test-client",
                    peers: [{
                        public_key: validPublicKey,
                        endpoint: {
                            host: "engage.cloudflareclient.com",
                            v4: "162.159.192.1",
                        },
                    }],
                    interface: {
                        addresses: {
                            v4: "172.16.0.2/32",
                        },
                    },
                },
            },
        }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    };

    try {
        const response = await worker.fetch(
            makeRequest("/warp", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "CF-Connecting-IP": "203.0.113.12",
                },
                body: JSON.stringify({ publicKey: validPublicKey }),
            }),
            { WARP_REGISTRATION_LIMITER: limiter }
        );

        assert.equal(response.status, 200);

        const responseText = await response.text();
        const data = JSON.parse(responseText);

        assert.equal(data.ok, true);
        assert.equal(data.config.interface.ipv4, "172.16.0.2/32");
        assert.equal(data.config.peer.publicKey, validPublicKey);
        assert.equal(upstreamCalls.length, 2);
        assert.equal(
            upstreamCalls[1].options.headers.Authorization,
            "Bearer secret-registration-token"
        );
        assert.equal(responseText.includes("secret-registration-token"), false);
        assert.deepEqual(limiter.calls, ["203.0.113.12"]);
    } finally {
        globalThis.fetch = originalFetch;
    }
});