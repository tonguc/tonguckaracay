import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

/** Signed login cookie for the private /squad tool. Server only. */
export const SQUAD_COOKIE = 'squad_session';
export const SQUAD_SESSION_SECONDS = 12 * 60 * 60;

const digest = (value: string) => createHash('sha256').update(value).digest();
const sign = (expires: string, secret: string) =>
  createHmac('sha256', secret).update(`squad:${expires}`).digest('hex');

export function isSquadPassword(value: unknown, secret: string | undefined): boolean {
  if (!secret || typeof value !== 'string') return false;
  return timingSafeEqual(digest(value), digest(secret));
}

export function createSquadToken(secret: string, now = Date.now()): string {
  const expires = String(now + SQUAD_SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires, secret)}`;
}

export function isSquadToken(token: string | undefined, secret: string | undefined, now = Date.now()): boolean {
  if (!token || !secret) return false;
  const [expires, signature, extra] = token.split('.');
  if (extra !== undefined || !/^\d+$/.test(expires) || !signature || Number(expires) <= now) return false;
  return timingSafeEqual(digest(signature), digest(sign(expires, secret)));
}
