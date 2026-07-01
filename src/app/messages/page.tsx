'use client';

import { useFeatures } from '@/lib/store/FeatureContext';

export default function MessagesPage() {
  const { isEnabled } = useFeatures();
  const newDmUi = isEnabled('new-dm-search-ui');

  return (
    <div>
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur border-b border-gray-200 dark:border-gray-800 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Messages</h1>
          <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M23 3c-6.62-.1-10.38 2.421-13.05 6.03C7.29 12.61 6 17.331 6 22h2c0-1.007.07-2.012.19-3H12c4.1 0 7.48-3.082 7.94-7.054C22.79 10.147 23.17 6.359 23 3zm-7 8h-1.5v2H16c.63-.016 1.2-.08 1.72-.188C16.95 15.24 14.68 17 12 17H8.55c.57-2.512 1.57-4.851 3-6.78 2.16-2.912 5.29-4.911 9.45-5.22-1.05 3.95-3.17 6.66-7 7z" />
            </svg>
          </button>
        </div>
        {newDmUi && (
          <div className="mt-3">
            <input
              type="text"
              placeholder="Search messages"
              className="w-full rounded-full bg-gray-100 dark:bg-gray-900 border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-black py-2 px-4 text-sm text-gray-900 dark:text-white placeholder-gray-500 outline-none transition-colors"
            />
          </div>
        )}
      </div>

      {newDmUi && (
        <div className="flex gap-2 px-4 py-3 border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
          {['All', 'Unread', 'Requests', 'Groups'].map(filter => (
            <button key={filter} className="text-sm font-medium px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 whitespace-nowrap transition-colors">
              {filter}
            </button>
          ))}
        </div>
      )}

      <div className="px-4">
        <div className="flex items-center gap-3 py-4 border-b border-gray-200 dark:border-gray-800">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
            X
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-900 dark:text-white">X Support</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">Welcome to X! Let us know if you have any questions.</p>
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">1d</span>
        </div>
      </div>
    </div>
  );
}
