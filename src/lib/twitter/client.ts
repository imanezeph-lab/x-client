import { TwitterCredentials, TimelineResponse, TwitterTweet, TwitterUser, QueryIds } from './types';
import { getBearerToken, getGraphqlBase, getQueryIds, getQueryId } from './query-ids';

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

function generateClientTransactionId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

let clientUuid = generateUUID();
let clientTransactionId = generateClientTransactionId();

export class TwitterApiClient {
  private credentials: TwitterCredentials;
  private queryIds: QueryIds | null = null;

  constructor(credentials: TwitterCredentials) {
    this.credentials = credentials;
  }

  private getHeaders(): Record<string, string> {
    return {
      'Authorization': `Bearer ${getBearerToken()}`,
      'Cookie': `auth_token=${this.credentials.authToken}; ct0=${this.credentials.ct0}`,
      'X-Csrf-Token': this.credentials.ct0,
      'X-Client-Uuid': clientUuid,
      'X-Client-Transaction-Id': clientTransactionId,
      'X-Twitter-Client-Language': 'en',
      'X-Twitter-Active-User': 'yes',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
      'Content-Type': 'application/json',
      'Origin': 'https://x.com',
      'Referer': 'https://x.com/',
    };
  }

  private async request<T>(path: string, variables: Record<string, unknown>, features?: Record<string, boolean>): Promise<T> {
    const qIds = this.queryIds || await getQueryIds();
    const operationName = path.split('/')[0];
    const queryId = getQueryId(operationName, qIds);

    const url = `${getGraphqlBase()}/${queryId}/${operationName}?variables=${encodeURIComponent(JSON.stringify(variables))}${features ? `&features=${encodeURIComponent(JSON.stringify(features))}` : ''}`;

    const res = await fetch(url, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    if (res.status === 429) {
      throw new Error('Rate limited by Twitter');
    }

    if (res.status === 401) {
      throw new Error('Authentication expired. Please re-login and update your cookies.');
    }

    if (!res.ok) {
      throw new Error(`Twitter API error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    if (data.errors && data.errors.length > 0) {
      const automationError = data.errors.find((e: any) => e.code === 372 || e.message?.includes('automated'));
      if (automationError) {
        throw new Error('Request blocked as automated. Device attestation detected.');
      }
    }

    return data as T;
  }

  async init(): Promise<void> {
    this.queryIds = await getQueryIds();
  }

  async getHomeTimeline(cursor?: string): Promise<TimelineResponse> {
    const variables: Record<string, unknown> = {
      count: 20,
      includePromotedContent: false,
      latestControlAvailable: true,
      requestContext: 'launch',
    };
    if (cursor) variables.cursor = cursor;

    const data = await this.request<any>('HomeTimeline', variables, {
      responsive_web_graphql_exclude_directive_enabled: true,
      verified_phone_label_enabled: false,
      responsive_web_graphql_timeline_navigation_enabled: true,
      responsive_web_graphql_skip_user_profile_image_extensions_enabled: false,
      tweetypie_unmention_optimization_enabled: true,
      vibe_app_coming_soon_enabled: false,
    });

    return parseTimelineResponse(data);
  }

  async getUserTweets(userId: string, cursor?: string): Promise<TimelineResponse> {
    const variables: Record<string, unknown> = {
      userId,
      count: 20,
      includePromotedContent: false,
      withQuickPromoteEligibility: false,
    };
    if (cursor) variables.cursor = cursor;

    const data = await this.request<any>('UserTweets', variables);
    return parseTimelineResponse(data);
  }

  async getUserByScreenName(screenName: string): Promise<TwitterUser | null> {
    const variables = { screenName, withSafetyModeUserFields: true };
    const data = await this.request<any>('UserByScreenName', variables);
    return parseUser(data);
  }

  async getTweetDetail(tweetId: string): Promise<TwitterTweet | null> {
    const variables = { tweetId, count: 20, includePromotedContent: false };
    const data = await this.request<any>('TweetDetail', variables);
    return parseTweet(data);
  }
}

function parseTimelineResponse(data: any): TimelineResponse {
  const tweets: TwitterTweet[] = [];
  let cursorBottom: string | undefined;
  let cursorTop: string | undefined;

  try {
    const instructions = data?.data?.home?.home_timeline_urt?.instructions
      || data?.data?.user_result?.timeline?.timeline?.instructions
      || [];

    for (const instruction of instructions) {
      if (instruction.type === 'TimelineAddEntries') {
        for (const entry of instruction.entries || []) {
          if (entry.entryId?.startsWith('tweet-') || entry.entryId?.startsWith('profile-grid-')) {
            const tweet = parseTweetFromEntry(entry);
            if (tweet) tweets.push(tweet);
          }
          if (entry.entryId?.startsWith('cursor-bottom-')) {
            cursorBottom = entry.content?.value;
          }
          if (entry.entryId?.startsWith('cursor-top-')) {
            cursorTop = entry.content?.value;
          }
        }
      }
    }
  } catch (e) {
    console.warn('Failed to parse timeline:', e);
  }

  return { tweets, cursorBottom, cursorTop };
}

function parseTweetFromEntry(entry: any): TwitterTweet | null {
  try {
    const result = entry.content?.itemContent?.tweet_result?.result
      || entry.content?.itemContent?.tweet?.result;
    if (!result) return null;

    const core = result.core?.user_results?.result;
    const legacy = result.legacy || {};
    const coreLegacy = core?.legacy || {};

    return {
      id: result.restId || result.id || '',
      restId: result.restId || result.id || '',
      text: legacy.full_text || legacy.text || '',
      createdAt: legacy.created_at || '',
      userId: core?.restId || '',
      userName: coreLegacy.name || '',
      userScreenName: coreLegacy.screen_name || '',
      userProfileImageUrl: coreLegacy.profile_image_url_https || '',
      favoriteCount: legacy.favorite_count || 0,
      retweetCount: legacy.retweet_count || 0,
      replyCount: legacy.reply_count || 0,
      viewCount: legacy.ext_views?.count || legacy.view_count || 0,
      isRetweet: !!legacy.retweeted_status_result,
      isQuoted: !!legacy.quoted_status_result,
      media: parseMedia(legacy),
    };
  } catch {
    return null;
  }
}

function parseMedia(legacy: any): TwitterTweet['media'] {
  const entities = legacy.entities?.media || legacy.extended_entities?.media || [];
  return entities.map((m: any) => ({
    type: m.type === 'video' ? 'video' : m.type === 'animated_gif' ? 'animated_gif' : 'photo',
    url: m.media_url_https || '',
    previewUrl: m.media_url_https || '',
    width: m.original_info?.width || 0,
    height: m.original_info?.height || 0,
    videoVariants: m.video_info?.variants?.filter((v: any) => v.content_type === 'video/mp4').map((v: any) => ({
      bitrate: v.bitrate,
      contentType: v.content_type,
      url: v.url,
    })) || [],
  }));
}

function parseTweet(data: any): TwitterTweet | null {
  try {
    const result = data?.data?.threaded_conversation_with_injections?.instructions?.[0]?.entries?.[0]
      ?.content?.itemContent?.tweet?.result;
    if (!result) return null;
    return parseTweetFromEntry({ content: { itemContent: { tweet: { result } } } });
  } catch {
    return null;
  }
}

function parseUser(data: any): TwitterUser | null {
  try {
    const result = data?.data?.user?.result;
    if (!result) return null;
    const legacy = result.legacy || {};
    return {
      id: result.id || '',
      restId: result.restId || '',
      name: legacy.name || '',
      screenName: legacy.screen_name || '',
      profileImageUrl: legacy.profile_image_url_https || '',
      description: legacy.description || '',
      followersCount: legacy.followers_count || 0,
      friendsCount: legacy.friends_count || 0,
      statusesCount: legacy.statuses_count || 0,
      verified: !!legacy.verified,
      blueVerified: !!result.is_blue_verified,
    };
  } catch {
    return null;
  }
}

export { generateClientTransactionId };
