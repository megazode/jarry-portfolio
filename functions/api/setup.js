import { hash, json } from './_lib/auth.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB || !env.ADMIN_SETUP_KEY) {
    return json({ error: 'Setup is not configured.', stage: 'environment' }, 503);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: 'Invalid JSON.', stage: 'request' }, 400);
  }

  if (data.setup_key !== env.ADMIN_SETUP_KEY) {
    return json({ error: 'Unauthorized.', stage: 'setup_key' }, 401);
  }

  const username = String(data.username || '').trim();
  const password = String(data.password || '');

  if (!/^[a-zA-Z0-9_.-]{3,40}$/.test(username) || password.length < 12 || password.length > 200) {
    return json({ error: 'Use a 3–40 character username and password of at least 12 characters.', stage: 'validation' }, 400);
  }

  let stage = 'database_check';
  try {
    const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM admins').first();
    if (count?.n > 0) {
      return json({ error: 'An admin already exists.', stage: 'already_initialized' }, 409);
    }

    stage = 'password_hash';
    const salt = randomSalt();
    const password_hash = await hash(password, salt);

    stage = 'database_insert';
    await env.DB.prepare(
      'INSERT INTO admins(username,password_hash,password_salt) VALUES(?,?,?)'
    ).bind(username, password_hash, salt).run();

    return json({ ok: true, message: 'Admin created. Open /admin.html to sign in.' }, 201);
  } catch (error) {
    console.error('Admin setup failed at stage:', stage, error);
    return json({
      error: 'Admin setup failed.',
      stage,
      detail: String(error?.message || error || 'Unknown server error').slice(0, 500)
    }, 500);
  }
}

function randomSalt() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return [...bytes].map(value => value.toString(16).padStart(2, '0')).join('');
}
