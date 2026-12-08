# NexAmnezia

[English](README.md) | [فارسی](README.fa.md)

A free, open-source web-based configuration generator for WireGuard and AmneziaWG.

NexAmnezia supports two independent connection modes:

- **WARP Mode** – Register a device with Cloudflare WARP through your own self-hosted Cloudflare Worker.
- **Custom Server Mode** – Generate a WireGuard or AmneziaWG configuration for your own server without requiring a Cloudflare Worker.

## Features

- Two independent connection modes.
- AmneziaWG 1.5 and 2.0 configuration support.
- Automatic client key generation.
- Import an existing client private key and derive its public key.
- Show/hide private key visibility.
- Generate a QR code locally for the complete configuration.
- QR code generation works offline and does not send configuration data to third-party services.
- Configurable server endpoint, port, MTU, client address, and DNS.
- Configurable WARP API endpoint.
- WARP API URL is saved locally in the browser.
- IPv4 and IPv6 endpoint formatting.
- Support for AmneziaWG parameters, including Jc, Jmin, Jmax, S1-S4, H1-H4, and I1-I5.
- No account or subscription required by NexAmnezia.

## Connection Modes

### 1. WARP Mode

WARP Mode obtains the required Cloudflare WARP configuration through a Cloudflare Worker that you deploy and control.

To use this mode:

1. Deploy your own NexAmnezia Worker.
2. Copy its endpoint URL.
3. Enter the Worker URL in the **WARP API Endpoint** field.
4. Generate your configuration.

The Worker URL can be entered as the Worker origin or as a URL ending in `/warp`.

The Worker is not hosted by NexAmnezia. Each user is responsible for deploying and maintaining their own Worker.

### 2. Custom Server Mode

Custom Server Mode generates a configuration for your own WireGuard or AmneziaWG server.

This mode does not require:

- A Cloudflare Worker.
- A WARP API endpoint.
- A Cloudflare account.

You provide your server endpoint, port, server public key, and client address.

The client key pair can be generated automatically or imported from an existing private key.

## Client Key Management

NexAmnezia generates client keys locally in the browser using the bundled TweetNaCl library.

- A new client key pair is generated automatically.
- You can generate a new pair at any time.
- You can enter an existing private key.
- The corresponding public key is derived locally.
- The private key is masked by default and can be shown or hidden.

**Important:** Keep your private key secret. Never share it with untrusted services or publish it in configuration screenshots, logs, or repositories.

In WARP Mode, the public key is sent to your configured Worker for registration. The client private key is not sent to the Worker.

Custom Server Mode does not require communication with the NexAmnezia Worker.

## Running NexAmnezia

NexAmnezia is a static web application.

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Select your connection mode.
4. Configure the required settings.
5. Generate and save your configuration.

No local backend is required for Custom Server Mode.

WARP Mode requires a separately deployed Worker.

## Deploying Your Own Cloudflare Worker

The Worker source code is located in the `worker/` directory.

### Requirements

- A Cloudflare account.
- Node.js and npm.
- Permission to deploy Workers in your Cloudflare account.

### 1. Open the Worker directory

    cd worker

### 2. Install dependencies

    npm install

### 3. Configure Rate Limiting

Open `wrangler.jsonc` and find the `ratelimits` section.

Replace the sample `namespace_id` with a positive integer string that is unique within your Cloudflare account.

The default configuration is:

- Limit: 5 registration attempts.
- Period: 60 seconds.
- Key: Client IP address.

The supported periods are 10 or 60 seconds.

**Important:** Cloudflare Workers Rate Limiting is approximate, not a strict global limit. Counters are maintained separately across Cloudflare locations. Users sharing the same public IP may also share the same rate limit.

### 4. Run the tests

    npm test

The test suite uses Node.js built-in test runner and mocked upstream responses. It does not send real WARP registration requests to Cloudflare.

### 5. Validate the deployment

    npm run dry-run

### 6. Deploy the Worker

    npm run deploy

After deployment, Cloudflare will provide your Worker URL.

Enter that URL in the **WARP API Endpoint** field in NexAmnezia.

The application accepts the Worker origin or a URL ending in `/warp`.

For more information, see the official [Cloudflare Workers documentation](https://developers.cloudflare.com/workers/).

## Worker API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | Worker health check |
| POST | `/test` | Validates a public key without contacting the WARP API |
| POST | `/warp` | Registers a device and retrieves the required WARP configuration |

The Worker validates incoming public keys and applies rate limiting to registration requests.

It returns only the configuration fields required by NexAmnezia. Registration tokens and account metadata are not returned to the browser.

The `/test` endpoint is only a connection and public-key validation test. It does not register a device or contact the upstream WARP API.

## Privacy and Security

- Client private keys are generated and handled locally in the browser.
- Configuration QR codes are generated locally and contain the complete configuration, including the client private key. Treat them as sensitive information.
- The private key is not sent to the NexAmnezia Worker.
- In WARP Mode, the client public key is sent to your configured Worker for registration.
- The Worker communicates with the upstream WARP API.
- Registration tokens and account metadata are not returned to the browser.
- Each user deploys and controls their own Worker.

The Worker includes basic rate limiting. This is not a guarantee against abuse or denial-of-service attacks. The deployed Worker is a public endpoint, so its owner should monitor usage and Cloudflare account activity.

Do not use endpoint presets or server configurations unless you are authorized to use them.

## Endpoint Presets

NexAmnezia includes endpoint presets for convenience.

These endpoints may be operated by third parties. NexAmnezia does not own, operate, endorse, or guarantee their availability, performance, or suitability.

Users should verify that they are authorized to use a selected endpoint. You can also enter your own server endpoint.

## Third-Party Components

NexAmnezia bundles TweetNaCl for local client key generation.

- Library: [TweetNaCl.js](https://github.com/dchest/tweetnacl-js)
- Version: 1.0.3
- License: Unlicense
- License text: `vendor/TWEETNACL-LICENSE.txt`

NexAmnezia also bundles QRCode.js to generate configuration QR codes locally in the browser.

- Library: [QRCode.js](https://github.com/davidshimjs/qrcodejs)
- Version: 1.0.0
- License: MIT
- License text: `vendor/QRCODEJS-LICENSE.txt`

Each third-party library retains its own license. The MIT license in the repository root applies to the original NexAmnezia project code.

## License

NexAmnezia is licensed under the MIT License. See [LICENSE](LICENSE).

## Disclaimer

NexAmnezia is an independent open-source project. It is not affiliated with, endorsed by, or officially connected to Cloudflare or Amnezia.

Cloudflare WARP is a service provided by Cloudflare. WireGuard and AmneziaWG are separate technologies.

Use the software and network endpoints responsibly and in accordance with applicable laws and service terms.
