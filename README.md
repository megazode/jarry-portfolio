# JARRY. — Motion Graphics Portfolio

Responsive portfolio frontend and Cloudflare Pages Functions backend.

## Cloudflare deployment
1. Connect the existing Cloudflare Pages project serving megazode.pages.dev to this repository, production branch main.
2. Build command: blank / none. Build output directory: public.
3. Create a Cloudflare D1 database and apply schema.sql.
4. Add a Pages D1 binding named DB pointing to that database.
5. Add secret ADMIN_SETUP_KEY with a long random value, then redeploy.
Cloudflare account/project access is not provided by the GitHub connection, so linking this repo and configuring D1/secrets requires Cloudflare-side authorization.

## First admin
POST /api/setup once with JSON: {"setup_key":"YOUR_ADMIN_SETUP_KEY","username":"admin","password":"a-long-unique-password"}
The setup endpoint refuses if an admin already exists. Then visit /admin.html. Never commit passwords or secrets.

The email shown on the template is a placeholder; replace it with your real contact address before publishing.
