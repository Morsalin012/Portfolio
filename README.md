# Muhammad Morsalin — Portfolio

A responsive personal portfolio for research, projects, professional experience, skills, and certificates.

## Live website

[View my portfolio](https://morsalin012.github.io/Portfolio)

## Run locally

Open `index.html` in a browser. For a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/`. The root page redirects to `pages/portfolio.html`.

## Project structure

- `pages/` — public portfolio pages.
- `css/` — active and legacy stylesheets.
- `js/` — renderers, content data, animation polish, and admin logic.
- `admin/` — the separate visual portfolio editor.
- `assets/` — profile images and certificate previews.
- `index.html` — root entry point.

## Manage content

Open `admin/admin.html` to edit the portfolio. The editor supports section updates, new projects, jobs, skills, and certificates. Certificate entries include an image upload box, description, verification link, and image path field.

Changes are stored in the browser's local storage. Use **Export backup** before changing devices or clearing browser data. This is a static local editor, not server-backed authentication.

## Publish with GitHub Pages

Push the repository to GitHub and configure GitHub Pages to deploy from the main branch and root folder. The root `index.html` will redirect visitors to the public home page.

## Contact

- GitHub: [Morsalin012](https://github.com/Morsalin012)
- LinkedIn: [Muhammad Morsalin](https://www.linkedin.com/in/muhammad-morsalin-177538233)
- Email: [muhammadmorsalin12@gmail.com](mailto:muhammadmorsalin12@gmail.com)

## License

Source code is available under the [MIT License](./LICENSE). Personal content and certificate images are excluded from that grant.
