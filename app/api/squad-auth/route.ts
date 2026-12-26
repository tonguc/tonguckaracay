import { NextRequest, NextResponse } from 'next/server';
import { SQUAD_COOKIE, SQUAD_SESSION_SECONDS, createSquadToken, isSquadPassword } from '@/lib/squad-session';

export async function POST(req: NextRequest) {
  const secret = process.env.SQUAD_PASSWORD;
  if (!secret) return NextResponse.json({ ok: false }, { status: 500 });

  const body = await req.json().catch(() => null);
  if (!isSquadPassword(body?.password, secret)) {
    // Slows down password guessing.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return NextResponse.json({ ok: false });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SQUAD_COOKIE, createSquadToken(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/squad',
    maxAge: SQUAD_SESSION_SECONDS,
  });
  return res;
}
