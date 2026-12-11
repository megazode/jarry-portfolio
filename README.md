# JARRY. — Motion Graphics Portfolio

Responsive portfolio frontend and Cloudflare Pages Functions backend. The GitHub Actions workflow deploys to the existing Pages project named `megazode` using Wrangler, so it can be used with an existing Direct Upload Pages project too.

## One-time Cloudflare setup
1. In Cloudflare, create a D1 database named `jarry-portfolio-db` and copy its database ID.
2. Replace `REPLACE_WITH_YOUR_D1_DATABASE_ID` in `wrangler.toml` with that ID.
3. Create a Cloudflare API token with permissions to deploy Workers/Pages and manage D1 for this account.
4. In GitHub repository Settings → Secrets and variables → Actions, add:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
5. In Cloudflare Pages project `megazode` → Settings → Functions → D1 database bindings, bind variable `DB` to `jarry-portfolio-db` for production (and preview if you use previews).
6. In the Pages project's environment variables/secrets, add `ADMIN_SETUP_KEY` as a long random secret.
7. Push to `main` or run the GitHub Actions workflow manually. It applies `schema.sql` and deploys the `public` assets plus Pages Functions to `megazode.pages.dev`.

The repository workflow uses Wrangler Direct Upload. This is important because Cloudflare does not allow an existing Direct Upload Pages project to be converted to Git integration; Wrangler can deploy to the existing project. See Cloudflare's [Direct Upload documentation](https://developers.cloudflare.com/pages/get-started/direct-upload/).

## First admin account
After the first deployment, send a POST request to `https://megazode.pages.dev/api/setup` with JSON:
```json
{"setup_key":"YOUR_ADMIN_SETUP_KEY","username":"your-admin-name","password":"a-long-unique-password"}
```
The endpoint only creates the first admin account and refuses setup after one exists. Use a password of at least 12 characters. Then visit `https://megazode.pages.dev/admin.html`.

Never commit passwords or API tokens. After creating the first admin, you may remove `ADMIN_SETUP_KEY` from Cloudflare environment secrets.

## Project fields
- Title (required)
- YouTube/Vimeo URL (optional)
- Thumbnail URL (optional; overrides generated YouTube thumbnail)
- Description (optional)
- Published/draft
- Sort order

The contact email in the homepage is a placeholder. Replace it with your real contact address before publishing.
