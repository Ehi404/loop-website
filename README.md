# Loopy website

Plain HTML. No build step, nothing to install.

| Page | File |
|---|---|
| Home (both apps) | `index.html` |
| Loopy (camera) | `loopy.html` |
| Loopy Voice + pricing | `voice.html` |
| Downloads | `download.html` |
| Support, setup guide, FAQ | `support.html` |
| Terms, privacy, refunds | `legal.html` |

## Changing download links (the only file you normally edit)

Open **`downloads.js`**:

- Paste a link between the quotes and that button downloads it.
- Leave a link empty (`''`) and that button shows **Coming soon** when clicked.
- **Loopy Voice for Mac is ready?** Paste its link into `voice.mac`, update `version` if needed, upload the file. Done.
- **New Windows version?** Replace the link and the `version` number.

## Putting it online with GitHub Pages

1. Upload every file in this folder (keep the `assets` folder) to the root of your website repo.
2. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
3. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.
