'use client';

import { useState } from 'react';

export default function SettingsPage() {
  const [authToken, setAuthToken] = useState('');
  const [ct0, setCt0] = useState('');
  const [status, setStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    if (!authToken || !ct0) {
      setStatus('error');
      setMessage('Both auth_token and ct0 are required');
      return;
    }

    try {
      const res = await fetch('/api/auth/save-cookies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ authToken, ct0 }),
      });

      if (res.ok) {
        setStatus('saved');
        setMessage('Credentials saved successfully!');
      } else {
        setStatus('error');
        setMessage('Failed to save credentials');
      }
    } catch {
      setStatus('error');
      setMessage('Network error');
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Settings</h1>

      <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 mb-6">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Twitter Login</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          To connect to your Twitter account, you need to provide your session cookies.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              auth_token
            </label>
            <input
              type="text"
              value={authToken}
              onChange={e => setAuthToken(e.target.value)}
              placeholder="Paste your auth_token cookie value"
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black px-3 py-2 text-sm text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              ct0 (CSRF Token)
            </label>
            <input
              type="text"
              value={ct0}
              onChange={e => setCt0(e.target.value)}
              placeholder="Paste your ct0 cookie value"
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black px-3 py-2 text-sm text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {message && (
          <p className={`mt-3 text-sm ${status === 'saved' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {message}
          </p>
        )}

        <button
          onClick={handleSave}
          className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold px-6 py-2 rounded-full text-sm transition-colors"
        >
          Save Credentials
        </button>
      </div>

      <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">How to get your cookies</h3>
        <ol className="text-sm text-gray-500 dark:text-gray-400 space-y-2 list-decimal list-inside">
          <li>Login to x.com in your browser</li>
          <li>Open Developer Tools (F12)</li>
          <li>Go to Application &rarr; Cookies &rarr; x.com</li>
          <li>Copy the value of <code className="bg-gray-200 dark:bg-gray-800 px-1 rounded">auth_token</code></li>
          <li>Copy the value of <code className="bg-gray-200 dark:bg-gray-800 px-1 rounded">ct0</code></li>
          <li>Paste them above and save</li>
        </ol>
      </div>
    </div>
  );
}
