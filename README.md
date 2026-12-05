# Muhammad Morsalin — Portfolio

A responsive personal portfolio featuring my research, projects, professional experience, skills, and certificates.

## Preview locally

Open `index.html` or `portfolio.html` in a browser. To run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/`. The root URL opens `index.html`; the research-focused version is at `/portfolio.html`.

## Project files

- `index.html`, `main.css`, and `main.js` — primary portfolio page and its styles/interactions.
- `portfolio.html` and `css/styles.css` — research-focused portfolio page and its styles.
- `assets/` — images and certificate previews used by the pages.
- `.gitignore` — excludes local environments, secrets, and common private document formats.
- `LICENSE` — MIT license for the source code. Personal content and certificate images are excluded from that grant.

## Publish with GitHub Pages

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and the root folder, then save.
4. GitHub Pages serves `index.html` at the site root. The research-focused page can be opened at `/portfolio.html`.

If a push is rejected with a `non-fast-forward` error, the remote branch has commits missing locally. Integrate them before pushing:

```bash
git pull --rebase portfolio-remote main
git push -u portfolio-remote main
```

If Git reports conflicts, resolve the marked files, stage the resolutions with `git add <file>`, then continue with `git rebase --continue`. Avoid force-pushing unless you intentionally mean to replace remote history.

## Privacy and security

- This is a static site; it has no server, forms, API keys, or build dependencies.
- Review `git status` before pushing. `.gitignore` does not untrack files already committed.
- The portfolio displays contact details and certificate previews publicly. Remove them if you do not want them visible on a public repository or website.
- Keep private CV copies, thesis drafts, offer letters, credentials, and other private documents out of the repository. If a secret is pushed, revoke or rotate it; deleting it in a later commit does not remove it from Git history.

## Contact

- GitHub: [Morsalin012](https://github.com/Morsalin012)
- LinkedIn: [Muhammad Morsalin](https://www.linkedin.com/in/muhammad-morsalin/)
- Email: [muhammadmorsalin12@gmail.com](mailto:muhammadmorsalin12@gmail.com)

## License

The source code is available under the [MIT License](./LICENSE). Personal content, including my name, biography, contact details, research text, and certificate images, is excluded and may not be reused without my permission.
