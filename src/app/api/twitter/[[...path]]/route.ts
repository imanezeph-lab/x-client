import { NextRequest, NextResponse } from 'next/server';

const TWITTER_BASE = 'https://x.com/i/api';
const TWITTER_BEARER = 'AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path?: string[] }> }
) {
  const path = (await params).path || [];
  const searchParams = request.nextUrl.searchParams;

  const authToken = request.cookies.get('twitter_auth_token')?.value;
  const ct0 = request.cookies.get('twitter_ct0')?.value
    || request.headers.get('x-csrf-token');

  if (!authToken) {
    return NextResponse.json({ error: 'Not authenticated. Please login in Settings.' }, { status: 401 });
  }

  const targetPath = path.join('/');
  const targetUrl = `${TWITTER_BASE}/${targetPath}${searchParams.toString() ? '?' + searchParams.toString() : ''}`;

  try {
    const response = await fetch(targetUrl, {
      headers: {
        'Authorization': `Bearer ${TWITTER_BEARER}`,
        'Cookie': `auth_token=${authToken}; ct0=${ct0 || ''}`,
        'X-Csrf-Token': ct0 || '',
        'X-Twitter-Client-Language': 'en',
        'X-Twitter-Active-User': 'yes',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
        'Content-Type': 'application/json',
        'Origin': 'https://x.com',
        'Referer': 'https://x.com/',
      },
    });

    const data = await response.json();

    const res = NextResponse.json(data, { status: response.status });

    if (response.headers.get('x-rate-limit-remaining')) {
      res.headers.set('x-rate-limit-remaining', response.headers.get('x-rate-limit-remaining')!);
    }

    return res;
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Proxy error' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ path?: string[] }> }
) {
  const path = (await params).path || [];
  const authToken = request.cookies.get('twitter_auth_token')?.value;
  const ct0 = request.cookies.get('twitter_ct0')?.value
    || request.headers.get('x-csrf-token');

  if (!authToken) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const targetPath = path.join('/');
  const targetUrl = `${TWITTER_BASE}/${targetPath}`;
  const body = await request.json();

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${TWITTER_BEARER}`,
        'Cookie': `auth_token=${authToken}; ct0=${ct0 || ''}`,
        'X-Csrf-Token': ct0 || '',
        'X-Twitter-Client-Language': 'en',
        'X-Twitter-Active-User': 'yes',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
        'Content-Type': 'application/json',
        'Origin': 'https://x.com',
        'Referer': 'https://x.com/',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Proxy error' },
      { status: 500 }
    );
  }
}
