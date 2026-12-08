# Public deployment repository

- This repository is public. Keep only the generic loader, deployment tooling and encrypted content.
- Never add plaintext game builds/assets, encryption keys, complete access links, .env files or private source maps.
- `site/` is the only deployment input. `npm run build` copies an explicit file allowlist to `_site/`.
- Encrypt games in the private parent repository. Public CI must not receive decryption keys or private source access.
