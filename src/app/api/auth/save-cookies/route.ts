import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { authToken, ct0 } = await request.json();

  if (!authToken || !ct0) {
    return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
  }

  const res = NextResponse.json({ success: true });

  res.cookies.set('twitter_auth_token', authToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });

  res.cookies.set('twitter_ct0', ct0, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });

  return res;
}
