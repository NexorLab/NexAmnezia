const API_BASE =
    "https://api.cloudflareclient.com/v0i1909051800";

const UPSTREAM_TIMEOUT_MS = 20000;

const CORS_HEADERS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};

function json(data, status = 200, extraHeaders = {}) {

    return new Response(
        JSON.stringify(data, null, 2),
        {
            status,
            headers: {
                "Content-Type": "application/json; charset=UTF-8",
                ...CORS_HEADERS,
                ...extraHeaders,
            },
        }
    );
}


/*
 * Validate a canonical 32-byte Base64 WireGuard key.
 */

function isValidBase64Key(value) {

    if (
        typeof value !== "string" ||
        !/^[A-Za-z0-9+/]{43}=$/.test(value)
    ) {
        return false;
    }

    try {

        const decoded = atob(value);

        return (
            decoded.length === 32 &&
            btoa(decoded) === value
        );

    } catch {
        return false;
    }
}


/*
 * Call the upstream Cloudflare WARP API.
 *
 * The upstream token is kept inside this Worker
 * and is never returned to the browser.
 */

const MAX_REQUEST_BODY_BYTES = 1024;

/*
 * Read and validate a small JSON request body.
 * Enforces the limit while streaming, not just through headers.
 */

async function readJsonBody(request) {

    const contentType =
        (request.headers.get("Content-Type") || "")
            .split(";")[0]
            .trim()
            .toLowerCase();

    if (contentType !== "application/json") {

        return {
            response: json({
                ok: false,
                code: "UNSUPPORTED_CONTENT_TYPE",
                error: "Content-Type must be application/json.",
            }, 415),
        };
    }

    const contentLength =
        request.headers.get("Content-Length");

    if (contentLength !== null) {

        if (!/^\d+$/.test(contentLength)) {

            return {
                response: json({
                    ok: false,
                    code: "INVALID_CONTENT_LENGTH",
                    error: "Invalid Content-Length header.",
                }, 400),
            };
        }

        if (Number(contentLength) > MAX_REQUEST_BODY_BYTES) {

            return {
                response: json({
                    ok: false,
                    code: "REQUEST_BODY_TOO_LARGE",
                    error: "Request body exceeds the 1024-byte limit.",
                }, 413),
            };
        }
    }

    if (!request.body) {

        return {
            response: json({
                ok: false,
                code: "INVALID_JSON",
                error: "Request body must contain valid JSON.",
            }, 400),
        };
    }

    const reader = request.body.getReader();

    const chunks = [];

    let totalBytes = 0;

    try {

        while (true) {

            const { done, value } = await reader.read();

            if (done) {
                break;
            }

            totalBytes += value.byteLength;

            if (totalBytes > MAX_REQUEST_BODY_BYTES) {

                try {
                    await reader.cancel();
                } catch {
                    // Ignore cancellation errors.
                }

                return {
                    response: json({
                        ok: false,
                        code: "REQUEST_BODY_TOO_LARGE",
                        error: "Request body exceeds the 1024-byte limit.",
                    }, 413),
                };
            }

            chunks.push(value);
        }

    } catch {

        return {
            response: json({
                ok: false,
                code: "INVALID_REQUEST_BODY",
                error: "Could not read the request body.",
            }, 400),
        };
    }

    const bytes = new Uint8Array(totalBytes);

    let offset = 0;

    for (const chunk of chunks) {

        bytes.set(chunk, offset);

        offset += chunk.byteLength;
    }

    let text;

    try {

        text = new TextDecoder("utf-8", {
            fatal: true,
        }).decode(bytes);

    } catch {

        return {
            response: json({
                ok: false,
                code: "INVALID_UTF8",
                error: "Request body must contain valid UTF-8.",
            }, 400),
        };
    }

    let body;

    try {

        body = JSON.parse(text);

    } catch {

        return {
            response: json({
                ok: false,
                code: "INVALID_JSON",
                error: "Request body must contain valid JSON.",
            }, 400),
        };
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {

        return {
            response: json({
                ok: false,
                code: "INVALID_JSON",
                error: "JSON request body must be an object.",
            }, 400),
        };
    }

    return { body };
}

async function callWarpApi(url, options, step) {

    const controller = new AbortController();

    const timeoutId = setTimeout(
        () => controller.abort(),
        UPSTREAM_TIMEOUT_MS
    );

    try {

        const response = await fetch(url, {
            ...options,
            signal: controller.signal,
        });

        const responseText =
            await response.text();

        const contentType =
            response.headers.get("Content-Type") || "missing";

        /*
         * Handle upstream rate limiting before JSON parsing.
         */

        if (response.status === 429) {

            const retryAfter =
                response.headers.get("Retry-After");

            return {
                response: json(
                    {
                        ok: false,
                        step,
                        code: "WARP_RATE_LIMITED",
                        upstreamStatus: 429,
                        retryAfter: retryAfter || null,
                        error:
                            "Cloudflare is temporarily rate-limiting the WARP API. Please wait before trying again.",
                    },
                    429,
                    retryAfter
                        ? { "Retry-After": retryAfter }
                        : {}
                ),
            };
        }

        /*
         * Parse the upstream JSON response.
         */

        let data;

        try {

            data = JSON.parse(responseText);

        } catch {

            return {
                response: json(
                    {
                        ok: false,
                        step,
                        code: "UPSTREAM_INVALID_JSON",
                        upstreamStatus: response.status,
                        contentType,
                        bodyLength: responseText.length,
                        error:
                            "Cloudflare returned a non-JSON response.",
                    },
                    502
                ),
            };
        }

        /*
         * Handle other upstream HTTP errors.
         */

        if (!response.ok) {

            return {
                response: json(
                    {
                        ok: false,
                        step,
                        code: "UPSTREAM_HTTP_ERROR",
                        upstreamStatus: response.status,
                        error:
                            "Cloudflare WARP API rejected the request.",
                    },
                    502
                ),
            };
        }

        if (
            !data ||
            !data.result ||
            typeof data.result !== "object"
        ) {

            return {
                response: json(
                    {
                        ok: false,
                        step,
                        code: "UPSTREAM_INVALID_RESPONSE",
                        error:
                            "Cloudflare returned an unexpected response structure.",
                    },
                    502
                ),
            };
        }

        return {
            result: data.result,
        };

    } catch (error) {

        const timedOut =
            error?.name === "AbortError";

        return {
            response: json(
                {
                    ok: false,
                    step,
                    code: timedOut
                        ? "UPSTREAM_TIMEOUT"
                        : "UPSTREAM_UNAVAILABLE",
                    error: timedOut
                        ? "Cloudflare WARP API request timed out."
                        : "Could not connect to Cloudflare WARP API.",
                },
                timedOut ? 504 : 502
            ),
        };

    } finally {

        clearTimeout(timeoutId);

    }
}


/*
 * Main Worker entry point.
 */

export default {

    async fetch(request, env) {

        const url = new URL(request.url);

        /*
         * CORS preflight.
         */

        if (request.method === "OPTIONS") {

            return new Response(null, {
                status: 204,
                headers: CORS_HEADERS,
            });
        }

        /*
         * Health check.
         */

        if (
            request.method === "GET" &&
            url.pathname === "/"
        ) {

            return json({
                ok: true,
                service: "NexAmnezia API",
                version: "1.2.0",
            });
        }

        /*
         * Safe connection test.
         *
         * Does not contact the WARP API.
         * Does not echo the submitted public key.
         */

        if (
            request.method === "POST" &&
            url.pathname === "/test"
        ) {

            let body;

            try {

                const parsedBody = await readJsonBody(request);

                if (parsedBody.response) {

                    return parsedBody.response;

                }

                body = parsedBody.body;

            } catch {

                return json({
                    ok: false,
                    error: "Invalid JSON request.",
                }, 400);
            }

            const publicKey = body?.publicKey;

            if (!isValidBase64Key(publicKey)) {

                return json({
                    ok: false,
                    error: "Invalid WireGuard public key.",
                }, 400);
            }

            return json({
                ok: true,
                service: "NexAmnezia API",
                test: true,
                received: {
                    publicKeyLength: publicKey.length,
                },
                message:
                    "Public key received successfully. WARP API was NOT called.",
            });
        }

        /*
         * Real WARP registration.
         */

        if (
            request.method === "POST" &&
            url.pathname === "/warp"
        ) {

            /*
             * Protect the upstream WARP API from repeated requests.
             */

            const limiter =
                env?.WARP_REGISTRATION_LIMITER;

            if (!limiter || typeof limiter.limit !== "function") {

                return json({
                    ok: false,
                    code: "RATE_LIMITER_NOT_CONFIGURED",
                    error: "WARP rate limiter is not configured for this Worker.",
                }, 503);
            }

            const clientIp =
                request.headers.get("CF-Connecting-IP");

            if (!clientIp) {

                return json({
                    ok: false,
                    code: "RATE_LIMITER_UNAVAILABLE",
                    error: "Could not determine the client network.",
                }, 503);
            }

            let rateLimitResult;

            try {

                rateLimitResult = await limiter.limit({
                    key: clientIp,
                });

            } catch {

                return json({
                    ok: false,
                    code: "RATE_LIMITER_UNAVAILABLE",
                    error: "WARP registration protection is temporarily unavailable.",
                }, 503);
            }

            if (!rateLimitResult.success) {

                return json({
                    ok: false,
                    step: "rate_limit",
                    code: "CLIENT_RATE_LIMITED",
                    retryAfter: 60,
                    error: "Too many WARP registration attempts from this network. Please wait before trying again.",
                }, 429, {
                    "Retry-After": "60",
                });
            }

            let body;

            try {

                const parsedBody = await readJsonBody(request);

                if (parsedBody.response) {

                    return parsedBody.response;

                }

                body = parsedBody.body;

            } catch {

                return json({
                    ok: false,
                    error: "Invalid JSON request.",
                }, 400);
            }

            const publicKey = body?.publicKey;

            if (!isValidBase64Key(publicKey)) {

                return json({
                    ok: false,
                    error: "Invalid WireGuard public key.",
                }, 400);
            }

            /*
             * 1. Register device.
             */

            const registrationCall = await callWarpApi(
                `${API_BASE}/reg`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "User-Agent": "okhttp/3.12.1",
                    },

                    body: JSON.stringify({
                        install_id: "",
                        tos: new Date().toISOString(),
                        key: publicKey,
                        fcm_token: "",
                        type: "ios",
                        locale: "en_US",
                    }),
                },
                "register"
            );

            if (registrationCall.response) {
                return registrationCall.response;
            }

            const registration =
                registrationCall.result;

            const registrationId =
                registration.id;

            const token =
                registration.token;

            if (
                !registrationId ||
                !token ||
                typeof token !== "string"
            ) {

                return json({
                    ok: false,
                    step: "register",
                    code: "INVALID_REGISTRATION",
                    error:
                        "Cloudflare did not return valid registration credentials.",
                }, 502);
            }

            /*
             * 2. Enable WARP.
             */

            const enableCall = await callWarpApi(
                `${API_BASE}/reg/${encodeURIComponent(registrationId)}`,
                {
                    method: "PATCH",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`,
                        "User-Agent": "okhttp/3.12.1",
                    },

                    body: JSON.stringify({
                        warp_enabled: true,
                    }),
                },
                "enable_warp"
            );

            if (enableCall.response) {
                return enableCall.response;
            }

            /*
             * 3. Extract the required configuration.
             */

            const result = enableCall.result;

            const config =
                result.config || {};

            const peer =
                config.peers?.[0];

            const iface =
                config.interface || {};

            const addresses =
                iface.addresses || {};

            const ipv4 =
                addresses.v4;

            const serverPublicKey =
                peer?.public_key;

            if (
                typeof ipv4 !== "string" ||
                !ipv4 ||
                !isValidBase64Key(serverPublicKey)
            ) {

                return json({
                    ok: false,
                    step: "extract_config",
                    code: "INVALID_WARP_CONFIG",
                    error:
                        "Cloudflare returned an incomplete WARP configuration.",
                }, 502);
            }

            /*
             * 4. Return only the information
             * required by NexAmnezia.
             *
             * Registration tokens and account metadata
             * are never returned to the browser.
             */

            return json({

                ok: true,

                service: "NexAmnezia API",
                version: "1.2.0",

                config: {

                    client_id:
                        config.client_id || null,

                    interface: {
                        ipv4,
                    },

                    peer: {

                        publicKey:
                            serverPublicKey,

                        endpoint:
                            peer.endpoint?.host || null,

                        endpointV4:
                            peer.endpoint?.v4 || null,

                        endpointV6:
                            peer.endpoint?.v6 || null,
                    },
                },
            });
        }

        /*
         * Unknown route.
         */

        return json({
            ok: false,
            error: "Not found.",
        }, 404);
    },
};