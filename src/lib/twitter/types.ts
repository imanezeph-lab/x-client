export interface TwitterCredentials {
  authToken: string;
  ct0: string;
}

export interface TwitterUser {
  id: string;
  restId: string;
  name: string;
  screenName: string;
  profileImageUrl: string;
  description: string;
  followersCount: number;
  friendsCount: number;
  statusesCount: number;
  verified: boolean;
  blueVerified: boolean;
}

export interface TwitterTweet {
  id: string;
  restId: string;
  text: string;
  createdAt: string;
  userId: string;
  userName: string;
  userScreenName: string;
  userProfileImageUrl: string;
  favoriteCount: number;
  retweetCount: number;
  replyCount: number;
  viewCount: number;
  media?: TwitterMedia[];
  isRetweet: boolean;
  isQuoted: boolean;
  quotedTweet?: TwitterTweet;
}

export interface TwitterMedia {
  type: 'photo' | 'video' | 'animated_gif';
  url: string;
  previewUrl: string;
  width: number;
  height: number;
  videoVariants?: TwitterVideoVariant[];
}

export interface TwitterVideoVariant {
  bitrate?: number;
  contentType: string;
  url: string;
}

export interface TimelineResponse {
  tweets: TwitterTweet[];
  cursorBottom?: string;
  cursorTop?: string;
}

export interface QueryIds {
  [operation: string]: string;
}
