# game-dev-web

Public GitHub Pages shell for encrypted game experiments.

Only the generic browser loader and encrypted `site/content.bin` belong here.
Game source, plaintext builds and the shared access key stay in the private parent repository.

## Deploy

1. In repository Settings → Pages, select **GitHub Actions** as the source.
2. Push the reviewed changes to `main`, or run the Pages workflow manually.
3. The workflow builds and uploads only `_site/`, never the entire repository.

`npm run build` prepares the artifact locally using Node.js 24+ and no external dependencies.
Before the first encrypted bundle is supplied, the page displays an invitation screen.

The access URL has the form `https://choijione.github.io/game-dev-web/#key=<base64url-key>`.
The key is read from the fragment, removed from the address bar and used only in memory.
Reloading requires reopening the original invitation. Do not put real access links in issues or commits.

The encrypted format is `GDEV1` + 12-byte random IV + AES-256-GCM ciphertext with a 128-bit tag.
The header is authenticated as additional data. Plaintext is a versioned JSON bundle containing
game IDs, titles and self-contained HTML builds. A fresh IV is generated on every encryption.
The entire bundle is downloaded and decrypted before the game list appears.

Anyone with the shared key can access all games and copy decrypted content. This is link-based
sharing, not per-user authorization or DRM. Previously downloaded content cannot be revoked.
