import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from 'jose';

export interface Acceso {
  CONSULTAS_HOST: string;
  ACCESS_ISSUER?: string;
  ACCESS_AUD?: string;
  ADMIN_EMAILS?: string;
}

let cache: { issuer: string; resolver: JWTVerifyGetKey } | undefined;

function claves(issuer: string) {
  if (cache?.issuer !== issuer) {
    cache = { issuer, resolver: createRemoteJWKSet(new URL(`${issuer}/cdn-cgi/access/certs`)) };
  }
  return cache.resolver;
}

export async function autorizado(request: Request, config: Acceso) {
  const { CONSULTAS_HOST: host, ACCESS_ISSUER: issuer, ACCESS_AUD: audience } = config;
  const correos = config.ADMIN_EMAILS?.split(',').map(valor => valor.trim().toLowerCase());
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  const url = new URL(request.url);
  if (!token || !host || url.protocol !== 'https:' || url.host !== host ||
      !issuer || !/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer) ||
      !audience?.trim() || !correos?.every(correo => /^[^\s@*]+@[^\s@*]+$/.test(correo))) return false;
  try {
    const { payload } = await jwtVerify(token, claves(issuer), {
      issuer, audience, algorithms: ['RS256'], requiredClaims: ['exp', 'iat', 'email', 'sub'],
    });
    return payload.type === 'app' && typeof payload.sub === 'string' && !!payload.sub &&
      typeof payload.email === 'string' && correos.includes(payload.email.toLowerCase()) &&
      payload.iat! <= Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}
