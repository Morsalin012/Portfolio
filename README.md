<<<<<<< HEAD
# Muhammad Morsalin Portfolio

This is my personal portfolio site. I built it to feel calm, modern, and easy to browse, while still showing the work I care about: projects, certificates, education, and the path I’m following as a developer and researcher.

## What’s Inside

The site is a single-page portfolio with a few clear sections:

- a hero section with my photo, short intro, and quick links
- a toolkit section that shows the technologies I use most
- project cards with screenshots and short descriptions
- education and academic journey highlights
- a certificate section with clickable previews
- a contact area styled like a small terminal window

## Live Site

- Live site: add your deployed URL here

## Built With

- HTML5
- CSS3
- Google Fonts
- CSS Grid and Flexbox

## Project Layout

```text
Portfolio/
├── index.html
├── main.css
├── main.js
├── assets/
├── LICENSE
└── README.md
```

## A Few Notes

- The layout is fully responsive.
- Images are stored inside `assets/`.
- The certificate images open in full size when clicked.
- The design uses soft spacing, smooth hover effects, and a clean editorial style.

## Run It Locally

If you want to preview it on your machine, just open `index.html` in a browser.

If you prefer a local server, run:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Deploying

Because this is a static site, it can go live on GitHub Pages, Netlify, or Vercel without much setup.

For GitHub Pages:

1. Push the repository to GitHub.
2. Open `Settings` > `Pages`.
3. Choose `Deploy from a branch`.
4. Select the `main` branch and the root folder.
5. Make sure `index.html` is the entry file.

## Updating the Site

If you want to change the content, these are the main files to look at:

- `index.html` for text and structure
- `main.css` for styling and layout
- `main.js` for interactions and motion
- `assets/` for images and screenshots

## Contact

- GitHub: [Morsalin012](https://github.com/Morsalin012)
- LinkedIn: [Muhammad Morsalin](https://www.linkedin.com/in/muhammad-morsalin-177538233/)
- Email: [muhammadmorsalin12@gmail.com](mailto:muhammadmorsalin12@gmail.com)

## License

This project is released under the MIT License. See [LICENSE](LICENSE) for the full text.
=======
# Muhammad Morsalin — Portfolio

A responsive, static portfolio showcasing my research, projects, experience, skills, and certificates.

## Preview locally

Open `portfolio.html` in a browser, or use the VS Code Live Server extension from this folder. The page has no build step or package dependencies.

## Contents

- `portfolio.html` — portfolio page and theme controls
- `css/styles.css` — responsive layout, light theme, and dark theme
- `assets/certificates/` — certificate images displayed on the page

The theme selection is stored in the browser's local storage. It does not send data to a server.

## Publish with GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and the root folder, then save.
4. The portfolio page will be available at `https://<username>.github.io/<repository>/portfolio.html` once deployment completes.

For a personal site served from the root URL, GitHub Pages expects an `index.html` entry point. Rename `portfolio.html` to `index.html` if you want the page at the root of the Pages site.

## Security and privacy

- This is a static site. It has no server, forms, API keys, or build dependencies.
- `.gitignore` excludes local environments, secret files, and common private document formats. Review `git status` before pushing; ignore rules do not remove files that were already committed.
- The portfolio intentionally displays contact information and certificate images. Anyone who can access the public repository or published site can view them.
- Keep your CV, thesis drafts, internship offer letter, passwords, API keys, and other private documents out of this repository. If a secret is ever pushed, revoke or rotate it; deleting it in a later commit does not remove it from Git history.

## About

This site presents my education, research, professional experience, projects, skills, and certificates.

## License

The portfolio's source code is available under the [MIT License](./LICENSE). Personal content, including my name, biography, contact details, research text, and certificate images, is excluded and may not be reused without my permission.
>>>>>>> 8bf1fd9 (Add initial project files: .gitignore, LICENSE, README, CSS styles, HTML portfolio, and certificate images)
