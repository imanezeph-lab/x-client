import { QueryIds } from './types';

const FALLBACK_QUERY_IDS: QueryIds = {
  HomeTimeline: 'zFh96vdrF7bkVLpMCFM3lA',
  UserTweets: 'FtgXRuVINLbmnpemRsp1kA',
  TweetDetail: '8fXhUjSFtPJxRVI7QJ7Qng',
  SearchTimeline: 's6gFBuFiYR8n5J-hQMHbGQ',
  Bookmarks: 'kHXqCsgT28j8CQ8mhXg9Xw',
  Likes: 'dZSQH8wJsVBFYMV5K3X8EQ',
  UserByScreenName: 'GtLhS8dYrq6QD0GwF6EgBg',
};

const TWITTER_BEARER_TOKEN = 'AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA';
const API_BASE = 'https://api.twitter.com';
const GRAPHQL_BASE = 'https://x.com/i/api/graphql';

let cachedQueryIds: QueryIds | null = null;
let lastScrapeTime = 0;

const QUERY_ID_SCRAPE_INTERVAL = 1000 * 60 * 60;

export function getBearerToken(): string {
  return TWITTER_BEARER_TOKEN;
}

export function getApiBase(): string {
  return API_BASE;
}

export function getGraphqlBase(): string {
  return GRAPHQL_BASE;
}

export async function getQueryIds(forceRefresh = false): Promise<QueryIds> {
  if (!forceRefresh && cachedQueryIds && Date.now() - lastScrapeTime < QUERY_ID_SCRAPE_INTERVAL) {
    return cachedQueryIds;
  }

  try {
    const scraped = await scrapeQueryIds();
    if (scraped && Object.keys(scraped).length > 0) {
      cachedQueryIds = scraped;
      lastScrapeTime = Date.now();
      return scraped;
    }
  } catch {
    console.warn('Failed to scrape query IDs, using fallbacks');
  }

  return FALLBACK_QUERY_IDS;
}

async function scrapeQueryIds(): Promise<QueryIds | null> {
  try {
    const res = await fetch('https://x.com/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
      },
    });

    const html = await res.text();
    const mainJsMatch = html.match(/\/static\/js\/main\.\w+\.js/);

    if (!mainJsMatch) return null;

    const jsRes = await fetch(`https://x.com${mainJsMatch[0]}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
      },
    });

    const jsContent = await jsRes.text();
    const queryIds: QueryIds = {};

    const knownOps = ['HomeTimeline', 'UserTweets', 'TweetDetail', 'SearchTimeline', 'Bookmarks', 'Likes', 'UserByScreenName'];
    for (const op of knownOps) {
      const regex = new RegExp(`"${op}"[^}]*?"queryId"[^:]*:"([^"]+)"`);
      const match = jsContent.match(regex);
      if (match) {
        queryIds[op] = match[1];
      }
    }

    return Object.keys(queryIds).length > 0 ? queryIds : null;
  } catch {
    return null;
  }
}

export function getQueryId(operation: string, queryIds: QueryIds): string {
  return queryIds[operation] || FALLBACK_QUERY_IDS[operation] || '';
}
