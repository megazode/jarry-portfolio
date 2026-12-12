const enc=new TextEncoder();
async function hash(value,salt){
  const key=await crypto.subtle.importKey('raw',enc.encode(value),'PBKDF2',false,['deriveBits']);
  // Cloudflare Workers WebCrypto currently caps PBKDF2 iterations at 100,000.
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:100000,hash:'SHA-256'},key,256);
  return [...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('');
}
async function sha(value){
  const b=await crypto.subtle.digest('SHA-256',enc.encode(value));
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
}
function json(data,status=200,headers={}){
  return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...headers}});
}
function cookie(req){
  return (req.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('jarry_session='))?.split('=').slice(1).join('=')||'';
}
async function session(req,env){
  const token=cookie(req);
  if(!token||!env.DB)return null;
  const h=await sha(token);
  const row=await env.DB.prepare('SELECT admin_id FROM sessions WHERE token_hash=? AND expires_at>?').bind(h,Math.floor(Date.now()/1000)).first();
  return row?.admin_id||null;
}
function randomToken(){
  const b=crypto.getRandomValues(new Uint8Array(32));
  return [...b].map(x=>x.toString(16).padStart(2,'0')).join('');
}
export{hash,sha,json,cookie,session,randomToken};
