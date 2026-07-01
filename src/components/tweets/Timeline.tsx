'use client';

import { useState, useEffect, useRef } from 'react';
import type { TwitterTweet } from '@/lib/twitter/types';
import TweetCard from './TweetCard';

const POLL_INTERVAL = 30000;

export default function Timeline() {
  const [tweets, setTweets] = useState<TwitterTweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newCount, setNewCount] = useState(0);
  const tweetsRef = useRef<TwitterTweet[]>([]);

  const fetchTimeline = async () => {
    try {
      const res = await fetch('/api/twitter/timeline');
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to load timeline');
        setLoading(false);
        return;
      }

      if (!data.tweets || data.tweets.length === 0) {
        setLoading(false);
        return;
      }

      const currentIds = new Set(tweetsRef.current.map(t => t.restId));
      const unseen = data.tweets.filter((t: TwitterTweet) => !currentIds.has(t.restId));

      if (unseen.length > 0 && currentIds.size > 0 && tweetsRef.current[0]?.restId !== data.tweets[0]?.restId) {
        setNewCount(prev => prev + unseen.length);
        return;
      }

      tweetsRef.current = data.tweets;
      setTweets(data.tweets);
      setLoading(false);
    } catch {
      setError('Network error. Make sure you are connected.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimeline();
    const interval = setInterval(fetchTimeline, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const showNewPosts = () => {
    fetchTimeline().then(() => {
      setNewCount(0);
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  if (error && tweets.length === 0) {
    return (
      <div className="px-4 py-16 text-center">
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">{error}</p>
        <p className="text-gray-400 dark:text-gray-500 text-xs">
          Go to <a href="/settings" className="text-blue-500 hover:underline">Settings</a> to add your Twitter cookies.
        </p>
      </div>
    );
  }

  if (tweets.length === 0) {
    return (
      <div className="px-4 py-16 text-center">
        <p className="text-gray-500 dark:text-gray-400 text-sm">Your timeline is empty. Follow some people to get started.</p>
      </div>
    );
  }

  return (
    <div>
      {newCount > 0 && (
        <button
          onClick={showNewPosts}
          className="w-full py-2.5 text-sm font-medium text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors border-b border-gray-200 dark:border-gray-800"
        >
          Show {newCount} new {newCount === 1 ? 'post' : 'posts'}
        </button>
      )}
      {tweets.map(tweet => (
        <TweetCard key={tweet.restId} tweet={tweet} />
      ))}
    </div>
  );
}
