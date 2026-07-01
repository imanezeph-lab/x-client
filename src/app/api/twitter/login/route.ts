import { NextRequest, NextResponse } from 'next/server';

const TWITTER_BASE = 'https://api.twitter.com/1.1';
const API_BASE = 'https://x.com/i/api/1.1';
const BEARER = 'AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA';

function headers(extra: Record<string, string> = {}): Record<string, string> {
  return {
    'Authorization': `Bearer ${BEARER}`,
    'Content-Type': 'application/json',
    'Origin': 'https://x.com',
    'Referer': 'https://x.com/',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
    'X-Twitter-Client-Language': 'en',
    'X-Twitter-Active-User': 'yes',
    ...extra,
  };
}

export async function POST(request: NextRequest) {
  const { username, password } = await request.json();

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password are required' }, { status: 400 });
  }

  try {
    const guestRes = await fetch(`${API_BASE}/guest/activate.json`, {
      method: 'POST',
      headers: headers(),
    });
    const guestData = await guestRes.json();
    const guestToken = guestData.guest_token;

    const flowRes = await fetch(`${API_BASE}/onboarding/task.json`, {
      method: 'POST',
      headers: headers({ 'X-Guest-Token': guestToken }),
      body: JSON.stringify({
        input_flow_data: {
          flow_context: {
            referrer_context: {
              referrer_url: 'https://x.com',
              referral_details: 'login',
            },
            target_url: 'https://x.com',
            requested_variant: 'default',
          },
        },
        flow_name: 'login',
      }),
    });

    if (!flowRes.ok) {
      const err = await flowRes.text();
      return NextResponse.json({ error: `Login flow failed: ${flowRes.status}` }, { status: 502 });
    }

    const flowData = await flowRes.json();
    let flowToken = flowData.flow_token;
    if (!flowToken) {
      return NextResponse.json({ error: 'Could not start login flow' }, { status: 502 });
    }

    const subtaskIds = flowData.subtasks?.map((s: any) => s.subtask_id) || [];

    const submitSubtask = async (subtaskId: string, input: any, token: string) => {
      const body: any = {
        flow_token: token,
        subtask_inputs: [{
          subtask_id: subtaskId,
          ...input,
        }],
      };

      const res = await fetch(`${API_BASE}/onboarding/task.json`, {
        method: 'POST',
        headers: headers({ 'X-Guest-Token': guestToken }),
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Subtask ${subtaskId} failed: ${res.status} - ${errText}`);
      }

      const data = await res.json();
      const cookies = res.headers.get('set-cookie') || '';
      return { data, cookies };
    };

    let authToken: string | undefined;
    let ct0: string | undefined;
    let allCookies = '';

    for (const subtaskId of subtaskIds) {
      if (subtaskId === 'LoginJsInstrumentationSubtask') {
        const result = await submitSubtask(subtaskId, {
          js_instrumentation: {
            response: '{"rf":{"ee":"","er":"","a04ce5e66dd3abd505bd0a0f1c23879ff29df37f15c672241f79c5a6341a70eb":"","7932b6f7d1cdc4c2a7ed7cf4b00b025373f58939b27511995f18c4b43ad1af5":"EN"},"s":"","mk":"","tl":"","bl":""}',
          },
        }, flowToken);
        flowToken = result.data.flow_token;
        allCookies += result.cookies;

      } else if (subtaskId === 'LoginEnterUserIdentifier') {
        const result = await submitSubtask(subtaskId, {
          settings_list: {
            setting_responses: [{
              key: 'user_identifier',
              response_data: { text_data: { result: username } },
            }],
            link: 'next_link',
          },
        }, flowToken);
        flowToken = result.data.flow_token;
        allCookies += result.cookies;

      } else if (subtaskId === 'LoginEnterPassword') {
        const result = await submitSubtask(subtaskId, {
          enter_password: { password },
        }, flowToken);
        flowToken = result.data.flow_token;
        allCookies += result.cookies;

        const cookieMatch = allCookies.match(/auth_token=([^;]+)/);
        const ct0Match = allCookies.match(/ct0=([^;]+)/);
        authToken = cookieMatch?.[1];
        ct0 = ct0Match?.[1];

      } else if (subtaskId === 'AccountDuplicationCheck') {
        const result = await submitSubtask(subtaskId, {
          duplication_check: {},
        }, flowToken);
        flowToken = result.data.flow_token;
        allCookies += result.cookies;

        if (!authToken) {
          const cookieMatch = allCookies.match(/auth_token=([^;]+)/);
          const ct0Match = allCookies.match(/ct0=([^;]+)/);
          authToken = cookieMatch?.[1];
          ct0 = ct0Match?.[1];
        }
      }
    }

    if (!authToken || !ct0) {
      return NextResponse.json({ error: 'Login succeeded but could not extract session cookies. Try cookie paste in Settings.' }, { status: 502 });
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

  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Login failed' }, { status: 502 });
  }
}
