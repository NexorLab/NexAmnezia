const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const newKeysBtn = document.getElementById("newKeysBtn");

const configBox = document.getElementById("config");

const qrBtn = document.getElementById("qrBtn");
const qrPanel = document.getElementById("qrPanel");
const qrCodeBox = document.getElementById("qrCode");
const qrStatus = document.getElementById("qrStatus");

/*
 * Clear the QR code whenever the configuration changes.
 */
function clearQrCode() {

    qrCodeBox.replaceChildren();

    qrPanel.classList.add("hidden");

    qrBtn.textContent = "Show QR Code";
    qrBtn.setAttribute("aria-expanded", "false");

    qrStatus.textContent = "";
}
const clientPublicKeyBox =
    document.getElementById("clientPublicKey");

const clientPrivateKeyBox = document.getElementById("clientPrivateKey");
const privateKeyVisibilityBtn = document.getElementById("privateKeyVisibilityBtn");
const warpApiUrlInput = document.getElementById("warpApiUrl");

const endpointList =
    document.getElementById("endpointList");

const customJunkSettings =
    document.getElementById("customJunkSettings");

const enableIParameters =
    document.getElementById("enableIParameters");

const awgVersionSelect = document.getElementById("awgVersion");
const awg2SParameters = document.getElementById("awg2SParameters");


const iParameters =
    document.getElementById("iParameters");

// Default SIP camouflage values from the user's reference configuration.
const defaultI1 = "<b 0x494e56495445207369703a626f624062696c6f78692e636f6d205349502f322e300d0a5669613a205349502f322e302f55445020706333332e61746c616e74612e636f6d3b6272616e63683d7a39684734624b3737366173646864730d0a4d61782d466f7277617264733a2037300d0a546f3a20426f62203c7369703a626f624062696c6f78692e636f6d3e0d0a46726f6d3a20416c696365203c7369703a616c6963654061746c616e74612e636f6d3e3b7461673d313932383330313737340d0a43616c6c2d49443a20613834623463373665363637313040706333332e61746c616e74612e636f6d0d0a435365713a2033313431353920494e564954450d0a436f6e746163743a203c7369703a616c69636540706333332e61746c616e74612e636f6d3e0d0a436f6e74656e742d547970653a206170706c69636174696f6e2f7364700d0a436f6e74656e742d4c656e6774683a20300d0a0d0a>";
const defaultI2 = "<b 0x5349502f322e302031303020547279696e670d0a5669613a205349502f322e302f55445020706333332e61746c616e74612e636f6d3b6272616e63683d7a39684734624b3737366173646864730d0a546f3a20426f62203c7369703a626f624062696c6f78692e636f6d3e0d0a46726f6d3a20416c696365203c7369703a616c6963654061746c616e74612e636f6d3e3b7461673d313932383330313737340d0a43616c6c2d49443a20613834623463373665363637313040706333332e61746c616e74612e636f6d0d0a435365713a2033313431353920494e564954450d0a436f6e74656e742d4c656e6774683a20300d0a0d0a>";


const advancedToggle =
    document.getElementById("advancedToggle");

const advancedParameters =
    document.getElementById("advancedParameters");


/*
 * ==========================================
 * ENDPOINT PRESETS
 * ==========================================
 */

const endpointPresets = [

    "8.6.112.224:5279",
    "8.6.112.46:903",
    "8.6.112.206:3854",
    "8.6.112.31:859",
    "8.6.112.113:864",
    "8.6.112.60:5279",
    "8.6.112.219:4198",
    "8.6.112.104:878",
    "8.6.112.132:8854",
    "8.6.112.162:987",
    "8.6.112.90:955",
    "8.6.112.121:500",
    "8.6.112.208:2408",
    "8.6.112.146:942",
    "8.6.112.204:943",
    "8.6.112.138:8886",
    "8.6.112.148:890",
    "8.6.112.55:854",
    "8.6.112.82:987",
    "8.6.112.42:1010",
    "8.6.112.112:1387",
    "8.6.112.194:859",
    "8.6.112.45:5279",
    "8.6.112.168:934",
    "8.6.112.152:942",
    "8.6.112.138:987",
    "8.6.112.38:8319",
    "8.6.112.217:864",
    "8.6.112.155:8854",
    "8.6.112.225:943",
    "8.6.112.121:903",
    "8.6.112.10:1701",
    "8.6.112.232:1180",
    "8.6.112.44:1018",
    "8.6.112.135:8319",
    "8.6.112.96:4198",
    "8.6.112.31:3581",
    "8.6.112.27:942",
    "8.6.112.83:5956",
    "8.6.112.213:1014",
    "8.6.112.242:908",
    "8.6.112.40:7559",
    "8.6.112.132:908",
    "8.6.112.120:878",
    "8.6.112.230:1014",
    "8.6.112.131:8886",
    "8.6.112.168:3476",
    "8.6.112.14:1074",
    "8.6.112.237:3138",
    "8.6.112.13:4177",
    "8.6.112.203:854",
    "8.6.112.161:7152"

];


/*
 * ==========================================
 * CLIENT KEYS
 * ==========================================
 */

let clientPrivateKey = "";
let clientPublicKey = "";
let warpData = null;


/*
 * ==========================================
 * HELPERS
 * ==========================================
 */

function getConnectionMode() {

    const selected = document.querySelector(
        'input[name="connectionMode"]:checked'
    );

    return selected && selected.value === "custom"
        ? "custom"
        : "warp";
}


/*
 * Update fields according to the selected connection mode.
 */

function updateConnectionModeUI() {

    const isCustom =
        getConnectionMode() === "custom";

    const warpSettings =
        document.getElementById("warpEndpointSettings");

    const addressInput =
        document.getElementById("address");

    const addressLabel =
        document.querySelector('label[for="address"]');

    const serverPublicKeyHelp =
        document.getElementById("serverPublicKeyHelp");

    const serverPublicKeyInput =
        document.getElementById("publicKey");

    const serverPublicKeyGuide =
        document.getElementById("serverPublicKeyGuide");

    warpSettings.classList.toggle("hidden", isCustom);
    warpApiUrlInput.disabled = isCustom;

    addressInput.disabled = !isCustom;

    addressInput.placeholder = isCustom
        ? "Example: 10.0.0.2/32"
        : "Assigned automatically by Cloudflare WARP";

    if (addressLabel) {
        addressLabel.textContent = isCustom
            ? "Client Address"
            : "Client Address (assigned by WARP)";
    }

    serverPublicKeyHelp.textContent = isCustom
        ? "Required. Enter the public key of your WireGuard or AmneziaWG server."
        : "Optional. The WARP server public key is used automatically unless you enter a different key.";

    serverPublicKeyGuide.classList.toggle("hidden", !isCustom);

    serverPublicKeyInput.placeholder = isCustom
        ? "Required - Server public key"
        : "Optional - Server public key";

    configBox.value = "";

    clearQrCode();
}

/*
 * Copy the WireGuard / AmneziaWG server public-key command.
 */

document.querySelectorAll(".copy-command-button").forEach((button) => {

    button.addEventListener("click", async () => {

        const command = button.dataset.copyCommand;

        if (!command) {
            return;
        }

        try {

            await navigator.clipboard.writeText(command);

        } catch (error) {

            const temporaryInput = document.createElement("textarea");

            temporaryInput.value = command;
            temporaryInput.setAttribute("readonly", "");
            temporaryInput.style.position = "fixed";
            temporaryInput.style.opacity = "0";

            document.body.appendChild(temporaryInput);

            temporaryInput.select();

            let copied = false;

            try {
                copied = document.execCommand("copy");
            } catch (copyError) {
                copied = false;
            }

            temporaryInput.remove();

            if (!copied) {
                alert("Could not copy the command. Please copy it manually.");
                return;
            }
        }

        alert("Command copied.");

    });

});

function getValidatedWarpApiUrl() {

    const value = getValue("warpApiUrl");

    if (!value) {
        alert("Please enter your WARP API Endpoint.");
        return null;
    }

    let parsed;

    try {
        parsed = new URL(value);
    } catch (error) {
        alert("Please enter a valid WARP API URL.");
        return null;
    }

    const isLocalHost = [
        "localhost",
        "127.0.0.1",
        "[::1]"
    ].includes(parsed.hostname);

    if (
        parsed.protocol !== "https:" &&
        !(parsed.protocol === "http:" && isLocalHost)
    ) {
        alert("WARP API must use HTTPS. HTTP is allowed only for localhost.");
        return null;
    }

    if (
        parsed.username ||
        parsed.password ||
        parsed.search ||
        parsed.hash
    ) {
        alert("WARP API URL must not contain credentials, query parameters, or fragments.");
        return null;
    }

    const pathname =
        parsed.pathname.replace(/\/+$/, "") || "/";

    if (pathname === "/") {
        parsed.pathname = "/warp";
    } else if (!pathname.endsWith("/warp")) {
        alert("WARP API URL must point to the /warp endpoint.");
        return null;
    } else {
        parsed.pathname = pathname;
    }

    return parsed.href;
}


/*
 * Restore the saved WARP API URL.
 */

function restoreWarpApiUrl() {

    try {
        warpApiUrlInput.value =
            window.localStorage.getItem("nexamnezia.warpApiUrl") || "";
    } catch (error) {
        // Continue without persistent browser storage.
    }
}


/*
 * Save the WARP API URL locally in this browser.
 */

function persistWarpApiUrl() {

    try {

        const value =
            warpApiUrlInput.value.trim();

        if (value) {
            window.localStorage.setItem(
                "nexamnezia.warpApiUrl",
                value
            );
        } else {
            window.localStorage.removeItem(
                "nexamnezia.warpApiUrl"
            );
        }

    } catch (error) {
        // Continue without persistent browser storage.
    }
}


function getValue(id) {

    const element = document.getElementById(id);

    if (!element) {
        return "";
    }

    return element.value.trim();
}


function getNumber(id) {

    const value = getValue(id);

    if (value === "") {
        return null;
    }

    return Number(value);
}


/*
 * Convert Uint8Array to Base64.
 */

function bytesToBase64(bytes) {

    let binary = "";

    for (let i = 0; i < bytes.length; i++) {

        binary += String.fromCharCode(
            bytes[i]
        );

    }

    return btoa(binary);
}


/*
 * ==========================================
 * KEY GENERATION
 * ==========================================
 */

function generateClientKeys() {

    if (
        typeof nacl === "undefined" ||
        !nacl.box ||
        !nacl.box.keyPair ||
        typeof nacl.box.keyPair.fromSecretKey !== "function"
    ) {

        alert("Cryptographic library failed to load.");

        return false;
    }

    try {

        const keyPair = nacl.box.keyPair();

        clientPrivateKey =
            bytesToBase64(keyPair.secretKey);

        clientPublicKey =
            bytesToBase64(keyPair.publicKey);

        clientPrivateKeyBox.value =
            clientPrivateKey;

        clientPublicKeyBox.value =
            clientPublicKey;

        warpData = null;
        configBox.value = "";

        clearQrCode();

        return true;

    } catch (error) {

        alert("Could not generate client keys.");

        return false;
    }
}


/*
 * ==========================================
 * BASE64 KEY VALIDATION
 * ==========================================
 */

function isValidBase64Key(value) {

    if (!value) {
        return false;
    }

    const normalized = value.trim();

    if (!/^[A-Za-z0-9+/]{43}=$/.test(normalized)) {
        return false;
    }

    try {

        const decoded = atob(normalized);

        return (
            decoded.length === 32 &&
            btoa(decoded) === normalized
        );

    } catch (error) {

        return false;
    }
}


/*
 * Synchronize the private key input and derive its public key.
 */

function syncClientKeyFromInput() {

    const value =
        clientPrivateKeyBox.value.trim();

    if (value !== clientPrivateKey) {

        clientPrivateKey = value;
        clientPublicKey = "";

        clientPublicKeyBox.value = "";

        // A WARP registration belongs to the previous client key.
        warpData = null;

        configBox.value = "";

        clearQrCode();
    }

    if (!isValidBase64Key(value)) {

        clientPublicKey = "";
        clientPublicKeyBox.value = "";

        return false;
    }

    if (clientPublicKey) {
        return true;
    }

    if (
        typeof nacl === "undefined" ||
        !nacl.box ||
        !nacl.box.keyPair ||
        typeof nacl.box.keyPair.fromSecretKey !== "function"
    ) {
        return false;
    }

    try {

        const binary = atob(value);
        const secretKey = new Uint8Array(binary.length);

        for (let i = 0; i < binary.length; i++) {
            secretKey[i] = binary.charCodeAt(i);
        }

        const keyPair =
            nacl.box.keyPair.fromSecretKey(secretKey);

        clientPublicKey =
            bytesToBase64(keyPair.publicKey);

        clientPublicKeyBox.value =
            clientPublicKey;

        return true;

    } catch (error) {

        clientPublicKey = "";
        clientPublicKeyBox.value = "";

        return false;
    }
}


/*
 * ==========================================
 * ENDPOINT LIST
 * ==========================================
 */

function buildEndpointList() {

    endpointList.innerHTML = "";


    endpointPresets.forEach(
        (endpoint) => {

            const item =
                document.createElement("div");


            item.className =
                "endpoint-item";


            item.dataset.endpoint =
                endpoint;


            const text =
                document.createElement("span");


            text.className =
                "endpoint-ip";


            text.textContent =
                endpoint;


            const tick =
                document.createElement("span");


            tick.className =
                "endpoint-tick";


            tick.textContent =
                "✓";


            item.appendChild(text);

            item.appendChild(tick);


            item.addEventListener(
                "click",
                () => {

                    selectEndpoint(
                        item,
                        endpoint
                    );

                }
            );


            endpointList.appendChild(item);

        }
    );
}


/*
 * Select an endpoint.
 */

function selectEndpoint(
    item,
    endpoint
) {

    const separator =
        endpoint.lastIndexOf(":");


    if (separator === -1) {
        return;
    }


    const server =
        endpoint.substring(
            0,
            separator
        );


    const port =
        endpoint.substring(
            separator + 1
        );


    document.getElementById(
        "server"
    ).value = server;


    document.getElementById(
        "port"
    ).value = port;


    document
        .querySelectorAll(
            ".endpoint-item"
        )
        .forEach(
            (element) => {

                element.classList.remove(
                    "selected"
                );

            }
        );


    item.classList.add(
        "selected"
    );


    configBox.value = "";

    clearQrCode();
}


/*
 * Default endpoint.
 */

function selectDefaultEndpoint() {

    const defaultEndpoint =
        "8.6.112.138:987";


    const item =
        Array.from(
            document.querySelectorAll(
                ".endpoint-item"
            )
        ).find(
            (element) =>
                element.dataset.endpoint ===
                defaultEndpoint
        );


    if (item) {

        selectEndpoint(
            item,
            defaultEndpoint
        );

    }
}


/*
 * ==========================================
 * JUNK PACKET PRESETS
 * ==========================================
 */

const junkPresets = {

    light: {

        jc: 3,
        jmin: 1,
        jmax: 3

    },

    heavy: {

        jc: 5,
        jmin: 10,
        jmax: 40

    }

};


/*
 * Set Junk Packet values.
 */

function setJunkValues(
    jc,
    jmin,
    jmax
) {

    document.getElementById(
        "jc"
    ).value = jc;


    document.getElementById(
        "jmin"
    ).value = jmin;


    document.getElementById(
        "jmax"
    ).value = jmax;
}


/*
 * Apply selected Junk Packet mode.
 */

function updateJunkPreset() {

    const selected =
        document.querySelector(
            'input[name="junkPreset"]:checked'
        );


    if (!selected) {
        return;
    }


    const mode =
        selected.value;


    if (
        mode === "light" ||
        mode === "heavy"
    ) {

        const preset =
            junkPresets[mode];


        setJunkValues(
            preset.jc,
            preset.jmin,
            preset.jmax
        );


        customJunkSettings.classList.add(
            "hidden"
        );


        return;
    }


    if (mode === "custom") {

        customJunkSettings.classList.remove(
            "hidden"
        );

    }

}


/*
 * ==========================================
 * AMNEZIA 1.5 I1-I5
 * ==========================================
 */

function updateIParametersVisibility() {

    if (
        enableIParameters.checked
    ) {

        iParameters.classList.remove(
            "hidden"
        );

    } else {

        iParameters.classList.add(
            "hidden"
        );

    }

}


function updateAwgVersionVisibility() {
    const isAwg2 = awgVersionSelect.value === "2.0";
    awg2SParameters.classList.toggle("hidden", !isAwg2);
    configBox.value = "";

    clearQrCode();
}

/*
 * ==========================================
 * ADVANCED PARAMETERS
 * ==========================================
 */

function toggleAdvancedParameters() {

    const isHidden =
        advancedParameters.classList.contains(
            "hidden"
        );


    if (isHidden) {

        advancedParameters.classList.remove(
            "hidden"
        );


        advancedToggle.classList.add(
            "advanced-open"
        );

    } else {

        advancedParameters.classList.add(
            "hidden"
        );


        advancedToggle.classList.remove(
            "advanced-open"
        );

    }

}


/*
 * ==========================================
 * VALIDATION
 * ==========================================
 */

function parseHRange(value, name) {
    const match = value.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) {
        alert(name + " must be a number or a range such as 100-200.");
        return null;
    }
    const start = Number(match[1]);
    const end = match[2] === undefined ? start : Number(match[2]);
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) ||
        start < 0 || end < start || end > 4294967295) {
        alert(name + " must be a valid unsigned 32-bit range.");
        return null;
    }
    return { start, end };
}

function validateHParameters() {
    const ranges = [];
    for (const id of ["h1", "h2", "h3", "h4"]) {
        const range = parseHRange(getValue(id), id.toUpperCase());
        if (!range) return false;
        if (awgVersionSelect.value !== "2.0" && range.start !== range.end) {
            alert("H parameter ranges require AmneziaWG 2.0. Use a single number in AWG 1.5.");
            return false;
        }
        ranges.push({ start: range.start, end: range.end, name: id.toUpperCase() });
    }
    for (let i = 0; i < ranges.length; i++) {
        for (let k = i + 1; k < ranges.length; k++) {
            if (ranges[i].start <= ranges[k].end && ranges[k].start <= ranges[i].end) {
                alert(ranges[i].name + " and " + ranges[k].name + " ranges must not overlap.");
                return false;
            }
        }
    }
    return true;
}

function validateNumber(
    id,
    name,
    min,
    max
) {

    const value =
        getNumber(id);


    if (value === null) {

        alert(
            `${name} is required.`
        );

        return false;
    }


    if (
        !Number.isInteger(value) ||
        value < min ||
        value > max
    ) {

        alert(
            `${name} must be an integer between ${min} and ${max}.`
        );

        return false;
    }


    return true;
}


/*
 * Validate server.
 */

function validateServer() {

    const server =
        getValue("server");


    if (!server) {

        alert(
            "Please enter an IP address or domain."
        );

        return false;
    }


    if (/\s/.test(server)) {

        alert(
            "IP / Domain must not contain spaces."
        );

        return false;
    }


    return true;
}


/*
 * Validate port.
 */

function validatePort() {

    const port =
        getNumber("port");


    if (port === null) {

        alert(
            "Please enter a port."
        );

        return false;
    }


    if (
        !Number.isInteger(port) ||
        port < 1 ||
        port > 65535
    ) {

        alert(
            "Port must be between 1 and 65535."
        );

        return false;
    }


    return true;
}


/*
 * ==========================================
 * MAIN VALIDATION
 * ==========================================
 */

function validateFields() {

    if (!validateServer()) {
        return false;
    }


    if (!validatePort()) {
        return false;
    }


    if (
        !validateNumber(
            "mtu",
            "MTU",
            576,
            9000
        )
    ) {

        return false;
    }


    if (
        getConnectionMode() === "custom" &&
        !getValue("address")
    ) {

        alert(
            "Please enter a client address."
        );

        return false;
    }


    if (!getValue("dns")) {

        alert(
            "Please enter a DNS server."
        );

        return false;
    }


    /*
     * Junk Packet validation.
     */

    if (
        !validateNumber(
            "jc",
            "Jc",
            0,
            128
        )
    ) {

        return false;
    }


    if (
        !validateNumber(
            "jmin",
            "Jmin",
            0,
            65535
        )
    ) {

        return false;
    }


    if (
        !validateNumber(
            "jmax",
            "Jmax",
            0,
            65535
        )
    ) {

        return false;
    }


    const jmin =
        getNumber("jmin");

    const jmax =
        getNumber("jmax");


    if (jmin > jmax) {

        alert(
            "Jmin cannot be greater than Jmax."
        );

        return false;
    }


    /*
     * Advanced S parameters.
     */

    if (
        !validateNumber(
            "s1",
            "S1",
            0,
            65535
        )
    ) {

        return false;
    }


    if (
        !validateNumber(
            "s2",
            "S2",
            0,
            65535
        )
    ) {

        return false;
    }


    /*
     * S3/S4 are emitted only for AWG 2.0.
     */
    if (awgVersionSelect.value === "2.0") {
        if (!validateNumber("s3", "S3", 0, 65535)) return false;
        if (!validateNumber("s4", "S4", 0, 65535)) return false;
    }

    /*
     * H values can be numbers or ranges and must not overlap.
     */
    if (!validateHParameters()) return false;


    /*
     * Server Public Key:
     * Required for Custom Server, optional for WARP.
     */

    const serverPublicKey =
        getValue("publicKey");

    if (
        getConnectionMode() === "custom" &&
        !serverPublicKey
    ) {

        alert(
            "Server Public Key is required in Custom Server mode."
        );

        return false;
    }

    if (
        serverPublicKey &&
        !isValidBase64Key(serverPublicKey)
    ) {

        alert(
            "Server Public Key must be a valid 32-byte Base64 WireGuard key."
        );

        return false;
    }


    if (!getValue("allowedIPs")) {

        alert(
            "Please enter Allowed IPs."
        );

        return false;
    }


    // PersistentKeepalive is optional; validate it only when provided.
    if (getValue("keepalive") !== "" &&
        !validateNumber("keepalive", "Persistent Keepalive", 0, 65535)) {
        return false;
    }


    /*
     * Validate the client private key and derive its public key.
     */

    if (!syncClientKeyFromInput()) {

        alert(
            "Please enter a valid 32-byte Base64 Client Private Key."
        );

        return false;
    }


    return true;
}


/*
 * ==========================================
 * GENERATE CONFIG
 * ==========================================
 */

async function generateConfig() {

    if (!validateFields()) {
        return;
    }

    const mode = getConnectionMode();

    const selectedServer = getValue("server");
    const selectedPort = getNumber("port");

    // Add brackets around IPv6 addresses when formatting the endpoint.
    const endpointHost =
        selectedServer.includes(":") &&
        !selectedServer.startsWith("[")
            ? `[${selectedServer}]`
            : selectedServer;

    const server =
        `${endpointHost}:${selectedPort}`;

    let address = "";
    let serverPublicKey = "";

    /*
     * ==========================================
     * WARP MODE
     * ==========================================
     */

    if (mode === "warp") {

        const warpApiUrl = warpData
            ? null
            : getValidatedWarpApiUrl();

        if (!warpData && !warpApiUrl) {
            return;
        }

        /*
         * Register with Cloudflare only when no
         * cached registration exists for this key.
         */

        if (!warpData) {

            try {

                generateBtn.disabled = true;

                generateBtn.textContent =
                    "Connecting to WARP...";

                const response = await fetch(
                    warpApiUrl,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            publicKey: clientPublicKey
                        })
                    }
                );

                const data = await response.json();

                if (
                    response.status === 429 ||
                    data?.code === "WARP_RATE_LIMITED"
                ) {

                    const retryAfter =
                        data?.retryAfter || "";

                    const retryMessage = retryAfter
                        ? ` Retry-After: ${retryAfter}.`
                        : " Please wait before trying again.";

                    throw new Error(
                        "Cloudflare is temporarily limiting WARP registrations (HTTP 429)." +
                        retryMessage
                    );
                }

                if (!response.ok || !data?.ok) {

                    throw new Error(
                        typeof data?.error === "string"
                            ? data.error
                            : "WARP API request failed."
                    );
                }

                warpData = data;

            } catch (error) {

                console.error(
                    "NexAmnezia: WARP configuration request failed."
                );

                alert(
                    "Could not get a WARP configuration.\n\n" +
                    error.message
                );

                return;

            } finally {

                generateBtn.disabled = false;

                generateBtn.textContent =
                    "Generate Config";
            }
        }

        /*
         * Validate the cached or newly received
         * WARP configuration.
         */

        const warpInterface =
            warpData?.config?.interface;

        const warpPeer =
            warpData?.config?.peer;

        if (
            !warpInterface ||
            typeof warpInterface.ipv4 !== "string" ||
            !warpInterface.ipv4 ||
            !warpPeer ||
            !isValidBase64Key(warpPeer.publicKey)
        ) {

            warpData = null;

            alert(
                "WARP API returned an incomplete or invalid configuration."
            );

            return;
        }

        address = warpInterface.ipv4;

        if (!address.includes("/")) {
            address += "/32";
        }

        // Allow an optional server public key override.
        serverPublicKey =
            getValue("publicKey") || warpPeer.publicKey;
    }

    /*
     * ==========================================
     * CUSTOM SERVER MODE
     * ==========================================
     */

    else {

        // No Cloudflare Worker request is made here.
        address = getValue("address");

        serverPublicKey =
            getValue("publicKey");
    }

    /*
     * Final connection data validation.
     */

    if (!isValidBase64Key(serverPublicKey)) {

        alert(
            "The Server Public Key is missing or invalid."
        );

        return;
    }

    if (!address) {

        alert(
            "Client Address is missing."
        );

        return;
    }

    /*
     * ==========================================
     * COMMON USER SETTINGS
     * ==========================================
     */

    const mtu = getNumber("mtu");

    const dns = getValue("dns");

    const jc = getNumber("jc");
    const jmin = getNumber("jmin");
    const jmax = getNumber("jmax");

    const s1 = getNumber("s1");
    const s2 = getNumber("s2");

    const s3 = getNumber("s3");
    const s4 = getNumber("s4");

    const awgVersion = awgVersionSelect.value;

    const h1 = getValue("h1");
    const h2 = getValue("h2");
    const h3 = getValue("h3");
    const h4 = getValue("h4");

    const allowedIPs = getValue("allowedIPs");

    const keepalive = getNumber("keepalive");

    /*
     * ==========================================
     * BUILD CONFIGURATION
     * ==========================================
     */

    const lines = [

        "[Interface]",

        `PrivateKey = ${clientPrivateKey}`,

        `Address = ${address}`,

        `DNS = ${dns}`,

        `MTU = ${mtu}`,

        "",

        `Jc = ${jc}`,

        `Jmin = ${jmin}`,

        `Jmax = ${jmax}`,

        `S1 = ${s1}`,

        `S2 = ${s2}`

    ];

    /*
     * AWG 2.0 parameters.
     */

    if (awgVersion === "2.0") {

        lines.push(
            `S3 = ${s3}`,
            `S4 = ${s4}`
        );
    }

    /*
     * H1-H4 parameters.
     */

    lines.push(
        `H1 = ${h1}`,
        `H2 = ${h2}`,
        `H3 = ${h3}`,
        `H4 = ${h4}`
    );

    /*
     * I1-I5 camouflage parameters.
     */

    if (enableIParameters.checked) {

        const i1 = getValue("i1");
        const i2 = getValue("i2");
        const i3 = getValue("i3");
        const i4 = getValue("i4");
        const i5 = getValue("i5");

        if (i1) lines.push(`I1 = ${i1}`);
        if (i2) lines.push(`I2 = ${i2}`);
        if (i3) lines.push(`I3 = ${i3}`);
        if (i4) lines.push(`I4 = ${i4}`);
        if (i5) lines.push(`I5 = ${i5}`);
    }

    /*
     * Peer configuration.
     */

    lines.push(

        "",

        "[Peer]",

        `PublicKey = ${serverPublicKey}`,

        `AllowedIPs = ${allowedIPs}`,

        `Endpoint = ${server}`

    );

    /*
     * PersistentKeepalive is optional.
     */

    if (getValue("keepalive") !== "") {

        lines.push(
            `PersistentKeepalive = ${keepalive}`
        );
    }

    /*
     * Display generated configuration.
     */

    clearQrCode();
    configBox.value =
        lines.join("\n");
}

/*
 * ==========================================
 * EVENT LISTENERS
 * ==========================================
 */


/*
 * Junk Packet radio buttons.
 */

document
    .querySelectorAll(
        'input[name="junkPreset"]'
    )
    .forEach(
        (radio) => {

            radio.addEventListener(
                "change",
                updateJunkPreset
            );

        }
    );


/*
 * AmneziaWG version selector.
 */

awgVersionSelect.addEventListener("change", updateAwgVersionVisibility);

document.querySelectorAll(
    'input[name="connectionMode"]'
).forEach((radio) => {
    radio.addEventListener("change", updateConnectionModeUI);
});

warpApiUrlInput.addEventListener("change", () => {
    persistWarpApiUrl();

    // A cached WARP registration belongs to the previous API configuration.
    warpData = null;

    configBox.value = "";

    clearQrCode();
});

// Update the public key whenever the private key changes.
clientPrivateKeyBox.addEventListener(
    "input",
    syncClientKeyFromInput
);

// Show or hide the private key.
privateKeyVisibilityBtn.addEventListener(
    "click",
    () => {

        const shouldShow =
            clientPrivateKeyBox.type === "password";

        clientPrivateKeyBox.type =
            shouldShow ? "text" : "password";

        privateKeyVisibilityBtn.textContent =
            shouldShow ? "Hide" : "Show";
    }
);


/*
 * Packet camouflage switch.
 */

enableIParameters.addEventListener(
    "change",
    () => {

        updateIParametersVisibility();

        configBox.value = "";

        clearQrCode();

    }
);


/*
 * Advanced section.
 */

advancedToggle.addEventListener(
    "click",
    () => {

        toggleAdvancedParameters();

    }
);


/*
 * Generate new client keys.
 */

newKeysBtn.addEventListener(
    "click",
    () => {

        if (!generateClientKeys()) {
            return;
        }


        configBox.value = "";

        clearQrCode();


        alert(
            "New client keys generated."
        );

    }
);


/*
 * Generate configuration.
 */

generateBtn.addEventListener(
    "click",
    generateConfig
);


/*
 * Copy configuration.
 */

copyBtn.addEventListener(
    "click",
    async () => {

        if (!configBox.value.trim()) {

            alert(
                "Generate a configuration first."
            );

            return;
        }


        try {

            await navigator.clipboard.writeText(
                configBox.value
            );


            alert(
                "Configuration copied."
            );

        } catch (error) {

            configBox.focus();

            configBox.select();


            try {

                document.execCommand(
                    "copy"
                );


                alert(
                    "Configuration copied."
                );

            } catch (copyError) {

                alert(
                    "Could not copy the configuration."
                );

            }

        }

    }
);


/*
 * Generate or hide the configuration QR code.
 * The complete configuration stays inside this browser.
 */

qrBtn.addEventListener(
    "click",
    () => {

        const config = configBox.value;

        if (!config.trim()) {

            alert("Generate a configuration first.");

            return;
        }

        // Clicking again hides and clears the QR code.
        if (!qrPanel.classList.contains("hidden")) {

            clearQrCode();

            return;
        }

        qrCodeBox.replaceChildren();
        qrStatus.textContent = "";

        qrPanel.classList.remove("hidden");

        qrBtn.textContent = "Hide QR Code";
        qrBtn.setAttribute("aria-expanded", "true");

        if (
            typeof QRCode === "undefined" ||
            !QRCode.CorrectLevel
        ) {

            qrStatus.textContent =
                "QR library failed to load. Please reload the application.";

            return;
        }

        try {

            new QRCode(
                qrCodeBox,
                {
                    text: config,
                    width: 400,
                    height: 400,
                    colorDark: "#000000",
                    colorLight: "#ffffff",
                    correctLevel: QRCode.CorrectLevel.L
                }
            );

            qrStatus.textContent =
                "QR code generated locally. It contains your full configuration, including your private key. Keep it private.";

        } catch (error) {

            qrCodeBox.replaceChildren();

            qrStatus.textContent =
                "This configuration may be too large for a single QR code. Use Copy or Download instead.";

            console.error(
                "NexAmnezia: QR code generation failed."
            );
        }
    }
);


/*
 * Download configuration.
 */

downloadBtn.addEventListener(
    "click",
    () => {

        if (!configBox.value.trim()) {

            alert(
                "Generate a configuration first."
            );

            return;
        }


        const blob =
            new Blob(
                [configBox.value],
                {
                    type:
                        "text/plain;charset=utf-8"
                }
            );


        const url =
            URL.createObjectURL(blob);


        const link =
            document.createElement("a");


        link.href = url;


        link.download =
            "nexamnezia.conf";


        document.body.appendChild(
            link
        );


        link.click();


        document.body.removeChild(
            link
        );


        URL.revokeObjectURL(url);

    }
);


/*
 * ==========================================
 * INITIALIZE PAGE
 * ==========================================
 */

buildEndpointList();

restoreWarpApiUrl();

updateConnectionModeUI();

selectDefaultEndpoint();

generateClientKeys();

// Pre-fill the two SIP camouflage parameters from the reference config.
document.getElementById("i1").value = defaultI1;
document.getElementById("i2").value = defaultI2;

updateJunkPreset();

updateIParametersVisibility();

updateAwgVersionVisibility();
