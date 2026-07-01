'use client';

import { useState, useCallback } from 'react';
import Timeline from '@/components/tweets/Timeline';
import { useFeatures } from '@/lib/store/FeatureContext';
import { useConfirmAction } from '@/components/features/ConfirmDialog';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'for-you' | 'following'>('for-you');
  const [tweetText, setTweetText] = useState('');
  const [showCircle, setShowCircle] = useState(false);
  const [undoTimer, setUndoTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [showUndo, setShowUndo] = useState(false);
  const { isEnabled } = useFeatures();
  const confirmTweet = useConfirmAction('tweet');

  const handlePost = useCallback(() => {
    if (!tweetText.trim()) return;

    confirmTweet(() => {
      if (isEnabled('undo-tweet')) {
        setShowUndo(true);
        const timer = setTimeout(() => {
          setShowUndo(false);
          setTweetText('');
        }, 5000);
        setUndoTimer(timer);
      } else {
        setTweetText('');
      }
    });
  }, [tweetText, confirmTweet, isEnabled]);

  const handleUndo = useCallback(() => {
    if (undoTimer) clearTimeout(undoTimer);
    setShowUndo(false);
  }, [undoTimer]);

  return (
    <div>
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Home</h1>
        </div>
        {!isEnabled('hide-spaces-bar') && (
          <div className="flex gap-4 px-4 py-2 border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
            {['Spaces', 'Live', 'Music', 'Gaming', 'News', 'Sports'].map(label => (
              <button key={label} className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 whitespace-nowrap px-3 py-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                {label}
              </button>
            ))}
          </div>
        )}
        <div className="flex border-b border-gray-200 dark:border-gray-800">
          <button
            onClick={() => setActiveTab('for-you')}
            className={`flex-1 py-3 text-center text-sm font-medium transition-colors relative ${
              activeTab === 'for-you'
                ? 'text-gray-900 dark:text-white'
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            For you
            {activeTab === 'for-you' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-[var(--accent)] rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('following')}
            className={`flex-1 py-3 text-center text-sm font-medium transition-colors relative ${
              activeTab === 'following'
                ? 'text-gray-900 dark:text-white'
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            Following
            {activeTab === 'following' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-[var(--accent)] rounded-full" />
            )}
          </button>
        </div>
      </div>

      <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
            U
          </div>
          <div className="flex-1">
            <input
              type="text"
              placeholder="What is happening?!"
              value={tweetText}
              onChange={e => setTweetText(e.target.value)}
              className="w-full bg-transparent text-lg text-gray-900 dark:text-white placeholder-gray-500 outline-none resize-none"
            />
            {isEnabled('voice-tweets-dms') && (
              <div className="mt-1">
                <button className="flex items-center gap-1.5 text-sm text-blue-500 hover:text-blue-600 transition-colors">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M12 14a3 3 0 003-3V5a3 3 0 10-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 0014 0h-2zm-5 9a1 1 0 100-2 1 1 0 000 2z" />
                  </svg>
                  Add voice
                </button>
              </div>
            )}
            {isEnabled('twitter-circle') && (
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() => setShowCircle(!showCircle)}
                  className={`flex items-center gap-1.5 text-sm px-3 py-1 rounded-full border transition-colors ${
                    showCircle
                      ? 'border-green-500 text-green-500 bg-green-50 dark:bg-green-900/20'
                      : 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M12 2C8.14 2 5 4.16 5 6.5c0 1.35.96 2.57 2.56 3.49C5.96 11.01 5 12.73 5 14.5c0 2.34 3.14 4.5 7 4.5s7-2.16 7-4.5c0-1.77-.96-3.49-2.56-4.51C18.04 9.07 19 7.85 19 6.5 19 4.16 15.86 2 12 2z" />
                  </svg>
                  {showCircle ? 'Twitter Circle' : 'Everyone'}
                </button>
              </div>
            )}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-gray-800">
              <div className="flex gap-2">
                {['Media', 'GIF', 'Poll', 'Emoji', 'Schedule'].map(label => (
                  <button
                    key={label}
                    className="p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 text-[var(--accent)] transition-colors"
                    title={label}
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                      <path d="M3 5.5C3 4.119 4.119 3 5.5 3h13C19.881 3 21 4.119 21 5.5v13c0 1.381-1.119 2.5-2.5 2.5h-13C4.119 21 3 19.881 3 18.5v-13zM5.5 5c-.276 0-.5.224-.5.5v9.086l3-3 3 3 5-5 3 3V5.5c0-.276-.224-.5-.5-.5h-13z" />
                    </svg>
                  </button>
                ))}
              </div>
              <button
                onClick={handlePost}
                className="bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold px-5 py-1.5 rounded-full text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!tweetText.trim()}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {showUndo && isEnabled('undo-tweet') && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-gray-900 dark:bg-gray-800 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-4">
          <span className="text-sm">Tweet sent</span>
          <button onClick={handleUndo} className="text-sm font-bold text-[var(--accent)] hover:underline">
            Undo
          </button>
        </div>
      )}

      <div className="timeline-container">
        <Timeline />
      </div>
    </div>
  );
}
