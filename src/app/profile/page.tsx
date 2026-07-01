'use client';

import { useFeatures } from '@/lib/store/FeatureContext';

export default function ProfilePage() {
  const { isEnabled } = useFeatures();

  const handleCopyProfile = () => {
    const info = `Name: User\nHandle: @username\nBio: This is a sample bio that can be translated and copied.\nFollowers: 1,234\nFollowing: 567`;
    navigator.clipboard.writeText(info);
    alert('Profile info copied to clipboard!');
  };

  const handleTranslateBio = () => {
    window.open(`https://translate.google.com/?sl=auto&tl=en&text=${encodeURIComponent('This is a sample bio that can be translated and copied.')}`, '_blank');
  };

  return (
    <div>
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur border-b border-gray-200 dark:border-gray-800 px-4 py-3">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Profile</h1>
      </div>

      <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500" />
      <div className="px-4 pb-4">
        <div className="flex items-end justify-between -mt-12 mb-4">
          <div className="w-24 h-24 rounded-full border-4 border-white dark:border-black bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl">
            U
          </div>
          <button className="mt-12 px-4 py-1.5 rounded-full border border-gray-300 dark:border-gray-600 text-sm font-bold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            Edit profile
          </button>
        </div>

        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">User</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">@username</span>
        </div>
        <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">This is a sample bio that can be translated and copied.</p>

        <div className="flex gap-4 mt-3 text-sm text-gray-500 dark:text-gray-400">
          <span><strong className="text-gray-900 dark:text-white">1,234</strong> Following</span>
          <span><strong className="text-gray-900 dark:text-white">5,678</strong> Followers</span>
        </div>

        {(isEnabled('copy-profile-info') || isEnabled('translate-bio')) && (
          <div className="flex gap-2 mt-3">
            {isEnabled('translate-bio') && (
              <button onClick={handleTranslateBio} className="flex items-center gap-1.5 text-sm text-blue-500 hover:text-blue-600 transition-colors px-3 py-1.5 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" />
                </svg>
                Translate bio
              </button>
            )}
            {isEnabled('copy-profile-info') && (
              <button onClick={handleCopyProfile} className="flex items-center gap-1.5 text-sm text-blue-500 hover:text-blue-600 transition-colors px-3 py-1.5 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                </svg>
                Copy info
              </button>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="flex border-b border-gray-200 dark:border-gray-800">
          {['Tweets', 'Replies', 'Media', 'Likes'].map(tab => (
            <button key={tab} className="flex-1 py-3 text-center text-sm font-medium text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors relative">
              {tab}
            </button>
          ))}
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-center py-12">No tweets yet</p>
      </div>
    </div>
  );
}
