'use client';

import { useRef } from 'react';
import type { TwitterTweet } from '@/lib/twitter/types';
import { useFeatures } from '@/lib/store/FeatureContext';
import { useConfirmAction } from '@/components/features/ConfirmDialog';
import { useSaveTweetAsImage } from '@/components/features/SaveTweetImage';
import DownloadVideoButton from '@/components/features/DownloadVideoButton';

function formatTime(iso: string): string {
  const d = new Date(iso);
  const now = Date.now();
  const diff = now - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'now';
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export default function TweetCard({ tweet }: { tweet: TwitterTweet }) {
  const { isEnabled } = useFeatures();
  const confirmLike = useConfirmAction('like');
  const saveTweet = useSaveTweetAsImage();
  const tweetRef = useRef<HTMLDivElement>(null);

  const hasVideo = tweet.media?.some(m => m.type === 'video' || m.type === 'animated_gif');
  const firstMedia = tweet.media?.[0];
  const videoUrl = hasVideo ? firstMedia?.videoVariants?.[0]?.url : undefined;

  return (
    <article ref={tweetRef} className="border-b border-gray-200 dark:border-gray-800 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-950 transition-colors cursor-pointer group">
      <div className="flex gap-3">
        <div className="shrink-0">
          {tweet.userProfileImageUrl ? (
            <img src={tweet.userProfileImageUrl} alt="" className="w-10 h-10 rounded-full object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
              {tweet.userName.charAt(0)}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 text-sm">
            <span className="font-bold text-gray-900 dark:text-white truncate">{tweet.userName}</span>
            <span className="text-gray-500 dark:text-gray-400 truncate">@{tweet.userScreenName}</span>
            <span className="text-gray-500 dark:text-gray-400">·</span>
            <span className="text-gray-500 dark:text-gray-400 whitespace-nowrap">{formatTime(tweet.createdAt)}</span>
            {isEnabled('padlock') && (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-gray-400 ml-auto" fill="currentColor">
                <path d="M12 2C9.243 2 7 4.243 7 7v3H6c-1.103 0-2 .897-2 2v8c0 1.103.897 2 2 2h12c1.103 0 2-.897 2-2v-8c0-1.103-.897-2-2-2h-1V7c0-2.757-2.243-5-5-5zm6 10v8H6v-8h12zm-6 3a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM9 7c0-1.654 1.346-3 3-3s3 1.346 3 3v3H9V7z" />
              </svg>
            )}
          </div>
          <p className="mt-0.5 text-[15px] text-gray-900 dark:text-white whitespace-pre-wrap leading-5 tweet-content">{tweet.text}</p>
          {firstMedia && (
            <div className="mt-3 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 relative">
              {firstMedia.type === 'photo' ? (
                <img
                  src={firstMedia.url}
                  alt="Tweet media"
                  className={`w-full object-cover ${isEnabled('video-zoom') ? 'cursor-zoom-in hover:scale-105 transition-transform' : ''}`}
                  style={{ maxHeight: 400 }}
                />
              ) : (
                <div className={`aspect-[16/9] bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 text-sm ${isEnabled('video-zoom') ? 'cursor-zoom-in hover:scale-105 transition-transform' : ''}`}>
                  <video src={videoUrl} controls className="w-full h-full object-cover" />
                </div>
              )}
              {videoUrl && <DownloadVideoButton videoUrl={videoUrl} />}
            </div>
          )}
          <div className="flex items-center justify-between mt-3 max-w-md text-gray-500 dark:text-gray-400">
            <button className="flex items-center gap-1 group">
              <div className="p-2 rounded-full group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <span className="text-xs group-hover:text-blue-500 transition-colors">{formatCount(tweet.replyCount)}</span>
            </button>
            <button className="flex items-center gap-1 group">
              <div className="p-2 rounded-full group-hover:bg-green-100 dark:group-hover:bg-green-900/30 transition-colors">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
                </svg>
              </div>
              <span className="text-xs group-hover:text-green-500 transition-colors">{formatCount(tweet.retweetCount)}</span>
            </button>
            <button onClick={() => confirmLike(() => {})} className="flex items-center gap-1 group">
              <div className="p-2 rounded-full group-hover:bg-pink-100 dark:group-hover:bg-pink-900/30 transition-colors">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-xs group-hover:text-pink-500 transition-colors">{formatCount(tweet.favoriteCount)}</span>
            </button>
            <button className="flex items-center gap-1 group">
              <div className="p-2 rounded-full group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
              <span className="text-xs group-hover:text-blue-500 transition-colors">{formatCount(tweet.viewCount)}</span>
            </button>
            <div className="flex items-center">
              {isEnabled('save-tweet-image') && (
                <button onClick={() => saveTweet(tweetRef.current)} className="p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors" title="Save as image">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M3 5.5C3 4.119 4.119 3 5.5 3h13C19.881 3 21 4.119 21 5.5v13c0 1.381-1.119 2.5-2.5 2.5h-13C4.119 21 3 19.881 3 18.5v-13zM5.5 5c-.276 0-.5.224-.5.5v9.086l3-3 3 3 5-5 3 3V5.5c0-.276-.224-.5-.5-.5h-13z" />
                  </svg>
                </button>
              )}
              <button className="p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
