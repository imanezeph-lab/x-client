import { NextRequest, NextResponse } from 'next/server';
import { TwitterApiClient } from '@/lib/twitter/client';

export async function GET(request: NextRequest) {
  const authToken = request.cookies.get('twitter_auth_token')?.value;
  const ct0 = request.cookies.get('twitter_ct0')?.value;

  if (!authToken || !ct0) {
    return NextResponse.json(
      { error: 'Not authenticated. Save your Twitter cookies in Settings.', tweets: [] },
      { status: 401 }
    );
  }

  const client = new TwitterApiClient({ authToken, ct0 });
  await client.init();

  try {
    const timeline = await client.getHomeTimeline();
    return NextResponse.json({ tweets: timeline.tweets, cursorBottom: timeline.cursorBottom });
  } catch (err: any) {
    const status = err.message?.includes('401') || err.message?.includes('Authentication') ? 401 : 500;
    return NextResponse.json(
      { error: err.message || 'Failed to fetch timeline', tweets: [] },
      { status }
    );
  }
}
