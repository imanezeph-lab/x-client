const TWITTER_GRAPHQL = 'https://x.com/i/api/graphql';
const TWITTER_BEARER = 'AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA';

const FALLBACK_QUERY_IDS: Record<string, string> = {
  HomeTimeline: 'zFh96vdrF7bkVLpMCFM3lA',
  UserTweets: 'FtgXRuVINLbmnpemRsp1kA',
  TweetDetail: '8fXhUjSFtPJxRVI7QJ7Qng',
  SearchTimeline: 's6gFBuFiYR8n5J-hQMHbGQ',
  Bookmarks: 'kHXqCsgT28j8CQ8mhXg9Xw',
  UserByScreenName: 'GtLhS8dYrq6QD0GwF6EgBg',
};

let clientUuid = '';
let clientTransactionId = '';

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

function generateTxId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

clientUuid = generateUUID();
clientTransactionId = generateTxId();

function getHeaders(authToken: string, ct0: string): Record<string, string> {
  return {
    Authorization: `Bearer ${TWITTER_BEARER}`,
    Cookie: `auth_token=${authToken}; ct0=${ct0}`,
    'X-Csrf-Token': ct0,
    'X-Client-Uuid': clientUuid,
    'X-Client-Transaction-Id': clientTransactionId,
    'X-Twitter-Client-Language': 'en',
    'X-Twitter-Active-User': 'yes',
    'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
    'Content-Type': 'application/json',
    Origin: 'https://x.com',
    Referer: 'https://x.com/',
  };
}

export async function fetchHomeTimeline(authToken: string, ct0: string, cursor?: string) {
  const queryId = FALLBACK_QUERY_IDS.HomeTimeline;
  const variables: any = {
    count: 20,
    includePromotedContent: false,
    latestControlAvailable: true,
    requestContext: 'launch',
  };
  if (cursor) variables.cursor = cursor;

  const url = `${TWITTER_GRAPHQL}/${queryId}/HomeTimeline?variables=${encodeURIComponent(JSON.stringify(variables))}`;
  const res = await fetch(url, { headers: getHeaders(authToken, ct0) });
  return res.json();
}

export async function fetchUserTweets(authToken: string, ct0: string, userId: string, cursor?: string) {
  const queryId = FALLBACK_QUERY_IDS.UserTweets;
  const variables: any = { userId, count: 20, includePromotedContent: false };
  if (cursor) variables.cursor = cursor;

  const url = `${TWITTER_GRAPHQL}/${queryId}/UserTweets?variables=${encodeURIComponent(JSON.stringify(variables))}`;
  const res = await fetch(url, { headers: getHeaders(authToken, ct0) });
  return res.json();
}

export async function fetchSearch(authToken: string, ct0: string, query: string, cursor?: string) {
  const queryId = FALLBACK_QUERY_IDS.SearchTimeline;
  const variables: any = {
    rawQuery: query,
    count: 20,
    product: 'Top',
  };
  if (cursor) variables.cursor = cursor;

  const url = `${TWITTER_GRAPHQL}/${queryId}/SearchTimeline?variables=${encodeURIComponent(JSON.stringify(variables))}`;
  const res = await fetch(url, { headers: getHeaders(authToken, ct0) });
  return res.json();
}

export async function fetchTweetDetail(authToken: string, ct0: string, tweetId: string) {
  const queryId = FALLBACK_QUERY_IDS.TweetDetail;
  const variables = { tweetId, count: 20, includePromotedContent: false };

  const url = `${TWITTER_GRAPHQL}/${queryId}/TweetDetail?variables=${encodeURIComponent(JSON.stringify(variables))}`;
  const res = await fetch(url, { headers: getHeaders(authToken, ct0) });
  return res.json();
}

export async function fetchUserByScreenName(authToken: string, ct0: string, screenName: string) {
  const queryId = FALLBACK_QUERY_IDS.UserByScreenName;
  const variables = { screenName, withSafetyModeUserFields: true };

  const url = `${TWITTER_GRAPHQL}/${queryId}/UserByScreenName?variables=${encodeURIComponent(JSON.stringify(variables))}`;
  const res = await fetch(url, { headers: getHeaders(authToken, ct0) });
  return res.json();
}
