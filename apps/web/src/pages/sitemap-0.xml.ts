const urls=['/','/comparadores','/utilidades','/metodologia','/blog'];
export function GET(){return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>https://utiliotools.com${u}</loc></url>`).join('')}</urlset>`,{headers:{'content-type':'application/xml'}})}
