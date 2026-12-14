# ZFS lockdown standard: Zero Academy Community

Review only. Do not merge this change. Do not deploy it. Do not publish a release from it.

## What this repository contains

This is the public lesson catalog for Zero Academy Community. `content/` holds the lessons, quizzes, and path list. `latest.json` is the version notice. The Windows installer is a file attached to GitHub Releases, named `ZeroAcademy-Community-Setup-<version>.exe`. This repository has no installer source, no application server, and no build that produces that exe.

## Post-quantum cryptography

This repository has no TLS client and no key generation, so no post-quantum preference was added.

Checked on Dec 14 2026:

- Node v22.24.0 reports OpenSSL 3.5.10. `tls.createSecureContext` accepts `X25519MLKEM768`, `SecP256r1MLKEM768`, `X25519`, and `prime256v1`.
- `crypto.generateKeyPairSync('ml-kem-768')` throws. That key type is not available.
- The system `openssl` command is 3.0.13. `openssl s_client -groups X25519MLKEM768` fails with `group 'X25519MLKEM768' cannot be set`.

Lesson text was left as written.

## Shipped files

`integrity/shipped-manifest.json` stores the SHA-256 of every file under `content/` and of `latest.json`. Honeypot files are outside that list.

`node scripts/verify-shipped.mjs` checks those lesson hashes and the lockdown hashes. Exit 0 means the bytes match. Exit 1 means they do not.

`scripts/Verify-Shipped.ps1` is the Windows install-time check. Run it before an installer copies lessons into place. A mismatch exits 1 and names `honeypot/_zfs/nice-try-still.png`. The script leaves lesson files alone.

The Setup executable already published on Releases stays as it is. Its source is not in this repository, so this change does not patch that binary.

After an intentional lesson edit, run `node scripts/refresh-shipped-manifest.mjs` so the shipped hashes follow the new bytes.

## Honeypots

`honeypot/_zfs/` holds fake environment, config, and git files for scanners. Each value uses `zfs_decoy_academy_<kind>_<32 hex>`. Hosts end in `.invalid`. The files say DECOY in their comments. `scripts/decoy-license.mjs` is the same kind of fake. `redeem()` does not use the network. It records a tamper trip and names the Nice Try still.

These files sit outside `content/`. `content/paths.json` does not list them. The README does not link to them. A lesson update that follows the catalog does not request them.

`honeypot/vercel.json` is the scanner rewrite list used by the other studio sites. It is not at the repository root, and this repository is not connected to a host. Leave it that way.

Anyone who opens this public repository can see the honeypot folder. The values are fake.

## Nice Try still

`honeypot/_zfs/nice-try.html` plays `nice-try.webm` once, shows the PNG when the viewer asks for reduced motion, and uses the GIF when WebM cannot play. The page has no links. Its robots meta is `noindex, nofollow, noarchive`.

The still in this repository is a placeholder card that reads "NICE TRY." The Mini Zero drawing lives in the private studio repositories. Copying those binaries through the available file API replaced bytes above 127, and this environment's git credential cannot clone those private repositories. The placeholder is a real PNG, GIF, and one-second WebM so the page still plays.

The install check names that still only after a hash mismatch. A normal lesson does not load it.

## Tests

`node --test test/lockdown.test.mjs`

`.github/workflows/lockdown.yml` runs that command and gitleaks 8.30.1 on pull requests and on pushes to `main`. The workflow has `contents: read`. It does not deploy and does not publish a release.

Gitleaks allowlists `integrity/shipped-manifest.json` and `integrity/lockdown-manifest.json`. Some lesson-file hashes resemble generic token shapes. The lesson files themselves stay in the scan.

`Verify-Shipped.ps1` is the install-time script for Windows. This environment has no PowerShell, so that script was not executed here. The Node checker covers the same manifests.

## What was left alone

Lesson files under `content/`, `latest.json`, and the README install steps are unchanged.
