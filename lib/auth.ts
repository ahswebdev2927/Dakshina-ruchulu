import { SignJWT, jwtVerify } from 'jose';

export const ADMIN_COOKIE_NAME = 'dr_admin_session';

function getSecretKey(): Uint8Array {
  const secret = process.env.ADMIN_SESSION_SECRET || 'fallback-dev-secret-change-in-prod';
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(email: string): Promise<string> {
  return new SignJWT({ email, role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecretKey());
}

export async function verifyAdminToken(
  token: string
): Promise<{ email: string; role: string } | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (typeof payload.email === 'string' && payload.role === 'admin') {
      return { email: payload.email, role: 'admin' };
    }
    return null;
  } catch {
    return null;
  }
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const expectedEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const expectedPassword = (process.env.ADMIN_PASSWORD || '').trim();
  if (!expectedEmail || !expectedPassword) return false;
  return email.trim().toLowerCase() === expectedEmail && password.trim() === expectedPassword;
}
