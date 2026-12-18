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

The admin panel uses Supabase Authentication and a Row Level Security-protected database table so authorized edits are shared with the public portfolio.

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in its SQL Editor.
2. Create the admin account under **Authentication → Users**. Keep public sign-ups disabled.
3. Add that user's UUID to `public.portfolio_admins` from the SQL Editor:

   ```sql
   insert into public.portfolio_admins (user_id) values ('YOUR_AUTH_USER_UUID');
   ```

4. Put the Supabase project URL and publishable/anon key in `SUPABASE_CONFIG` in `js/portfolio-data.js`. These values are public client configuration; never put the `service_role` key in the site.
5. Publish the site. Sign in at `https://morsalin012.github.io/Portfolio/admin/admin.html`. The first authorized sign-in seeds the live content table from the current portfolio data.

The editor supports section updates, projects, jobs, skills, certificates, profile photos, and a downloadable resume. Resume PDFs are uploaded to the public `portfolio-files` Storage bucket; only authorized portfolio admins can upload them. After changing the schema, run the updated [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor to create the bucket and upload policy. In the admin panel, open **Homepage**, choose a PDF under **Resume PDF**, and select **Save changes**. The homepage Résumé button then downloads the uploaded file. Use **Export backup** before changing content. Certificate image uploads remain stored in the content record; for large images, use an image URL instead.

## Publish with GitHub Pages

Push the repository to GitHub and configure GitHub Pages to deploy from the main branch and root folder. The root `index.html` will redirect visitors to the public home page.

## Contact

- LinkedIn: [Muhammad Morsalin](https://www.linkedin.com/in/muhammad-morsalin-177538233)
- Email: [muhammadmorsalin12@gmail.com](mailto:muhammadmorsalin12@gmail.com)

## License

Source code is available under the [MIT License](./LICENSE). Personal content and certificate images are excluded from that grant.
