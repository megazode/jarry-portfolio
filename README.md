# JARRY. — Motion Graphics Portfolio

A dark editorial motion-design portfolio for Cloudflare Pages.

## Included
- Responsive homepage, selected work, about and contact sections
- Project cards with hover title and project detail modal
- YouTube/Vimeo embeds and YouTube thumbnail generation
- Admin API (Pages Functions) for login, project CRUD, ordering and publishing
- Cloudflare D1 schema and deployment notes

## Deploy to the existing Cloudflare Pages project
1. In Cloudflare Dashboard, open the existing Pages project that serves `megazode.pages.dev`.
2. Connect it to this GitHub repository: `megazode/jarry-portfolio`, production branch `main`.
3. Set build command to blank / none and build output directory to `public`.
4. Create a D1 database (e.g. `jarry-portfolio-db`).
5. Apply `schema.sql` to that D1 database.
6. Add a Pages D1 binding named `DB` pointing to that database.
7. Add a secret environment variable `ADMIN_SETUP_KEY` with a long random value.
8. Trigger a new deployment after setting bindings and secrets.

The existing Cloudflare account and Pages project are not accessible through this GitHub connection, so the repository can be prepared here but the Cloudflare-side connection, D1 creation and secret configuration still require Cloudflare authorization.

## First admin setup
After deployment, call `POST /api/setup` once with JSON:
```json
{"setup_key":"YOUR_ADMIN_SETUP_KEY","username":"your-admin-name","password":"a-long-unique-password"}
```
The endpoint only creates the first admin account and refuses setup after an admin exists. Keep the setup key private. Remove the `ADMIN_SETUP_KEY` secret after setup if desired.

Then visit `/admin.html` to sign in and manage projects. Do not put credentials in this repository.

## Project fields
- title (required)
- video_url (YouTube or Vimeo URL, optional)
- thumbnail_url (optional; overrides generated YouTube thumbnail)
- description (optional)
- published (boolean)
- sort_order (number)
