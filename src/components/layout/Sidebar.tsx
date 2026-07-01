'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useFeatures } from '@/lib/store/FeatureContext';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: HomeIcon },
  { href: '/search', label: 'Search', icon: SearchIcon },
  { href: '/notifications', label: 'Notifications', icon: BellIcon },
  { href: '/messages', label: 'Messages', icon: EnvelopeIcon },
  { href: '/features', label: 'Features', icon: SlidersIcon },
  { href: '/profile', label: 'Profile', icon: UserIcon },
  { href: '/settings', label: 'Settings', icon: SettingsIcon },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { isEnabled } = useFeatures();
  const customTabBar = isEnabled('custom-tab-bar');

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-full w-[72px] lg:w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-black flex-col items-center lg:items-stretch py-2 z-50">
      <div className="px-3 lg:px-6 py-2 mb-2">
        <Link href="/" className="inline-flex items-center justify-center w-12 h-12 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
          <XLogo />
        </Link>
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-2 lg:px-3">
        {NAV_ITEMS.map(item => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 px-3 lg:px-4 py-3 rounded-full transition-colors ${
                isActive
                  ? 'font-bold text-gray-900 dark:text-white'
                  : 'text-gray-700 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800'
              }`}
            >
              <item.icon active={isActive} />
              <span className="hidden lg:block text-base">{item.label}</span>
            </Link>
          );
        })}
        {customTabBar && (
          <button className="flex items-center gap-4 px-3 lg:px-4 py-3 rounded-full text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors mt-2">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
            </svg>
            <span className="hidden lg:block text-base">Add shortcut</span>
          </button>
        )}
      </nav>

      <div className="px-2 lg:px-3 py-3">
        <button className="flex items-center gap-3 w-full px-3 lg:px-4 py-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
          <UserIcon active={false} />
          <div className="hidden lg:block text-left flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">Account</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">@username</p>
          </div>
        </button>
      </div>
    </aside>
  );
}

function XLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-gray-900 dark:text-white" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function HomeIcon({ active }: { active: boolean }) {
  return active ? (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M21.591 7.146L12.52 1.157c-.316-.21-.724-.21-1.04 0l-9.071 5.99c-.26.173-.409.456-.409.757v13.183c0 .502.418.913.929.913h5.143c.511 0 .929-.411.929-.913v-7.075h3.998v7.075c0 .502.418.913.929.913h5.143c.511 0 .929-.411.929-.913V7.903c0-.301-.149-.584-.409-.757z" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M21.591 7.146L12.52 1.157c-.316-.21-.724-.21-1.04 0l-9.071 5.99c-.26.173-.409.456-.409.757v13.183c0 .502.418.913.929.913h5.143c.511 0 .929-.411.929-.913v-7.075h3.998v7.075c0 .502.418.913.929.913h5.143c.511 0 .929-.411.929-.913V7.903c0-.301-.149-.584-.409-.757z" /></svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z" /></svg>
  );
}

function BellIcon({ active }: { active: boolean }) {
  return active ? (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M11.996 2c-4.062 0-7.49 3.021-7.999 7.051L2.866 18H7.1c.463 2.282 2.481 4 4.9 4s4.435-1.718 4.9-4h4.236l-1.143-8.958C19.48 5.017 16.054 2 11.996 2zM9.171 18h5.658c-.412 1.165-1.523 2-2.829 2s-2.417-.835-2.829-2z" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M19.993 9.042C19.48 5.017 16.054 2 11.996 2s-7.49 3.021-7.999 7.051L2.866 18H7.1c.463 2.282 2.481 4 4.9 4s4.435-1.718 4.9-4h4.236l-1.143-8.958zM12 20c-1.306 0-2.417-.835-2.829-2h5.658c-.412 1.165-1.522 2-2.829 2zm-6.866-4l.847-6.698C6.364 6.272 8.941 4 11.996 4s5.627 2.268 6.013 5.295L18.856 16H5.134z" /></svg>
  );
}

function EnvelopeIcon({ active }: { active: boolean }) {
  return active ? (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M1.998 4.499c0-.828.671-1.499 1.5-1.499h17c.828 0 1.5.671 1.5 1.499v2.858l-10 4.545-10-4.547V4.499zm0 5.053V19.5c0 .828.671 1.5 1.5 1.5h17c.828 0 1.5-.672 1.5-1.5V9.554l-10 4.545-10-4.547z" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M1.998 5.5c0-1.381 1.119-2.5 2.5-2.5h15c1.381 0 2.5 1.119 2.5 2.5v13c0 1.381-1.119 2.5-2.5 2.5h-15c-1.381 0-2.5-1.119-2.5-2.5v-13zm2.5-.5c-.276 0-.5.224-.5.5v2.764l8 3.636 8-3.636V5.5c0-.276-.224-.5-.5-.5h-15zm15.5 5.463l-8 3.636-8-3.636V18.5c0 .276.224.5.5.5h15c.276 0 .5-.224.5-.5v-8.037z" /></svg>
  );
}

function SlidersIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
      <path d="M4.5 3.75a.75.75 0 0 0-.75.75v4.5h3V4.5a.75.75 0 0 0-.75-.75h-1.5Zm5.25.75v4.5h3V4.5a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75Zm5.25 0v4.5h3V4.5a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75ZM4.5 13.5a.75.75 0 0 0-.75.75v4.5h3v-4.5a.75.75 0 0 0-.75-.75h-1.5Zm5.25.75a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 .75.75v4.5h-3v-4.5Zm5.25.75a.75.75 0 0 0-.75.75v4.5h3v-4.5a.75.75 0 0 0-.75-.75h-1.5Z" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
      <path d="M10.54 1.75h2.92l1.57 2.36c.11.17.32.25.53.21l2.53-.59 2.17 1.91-.34 2.56c-.04.2.05.4.22.5l2.22 1.52v2.96l-2.22 1.52c-.17.1-.26.3-.22.5l.34 2.56-2.17 1.91-2.53-.59c-.21-.04-.42.04-.53.21l-1.57 2.36h-2.92l-1.57-2.36c-.11-.17-.32-.25-.53-.21l-2.53.59-2.17-1.91.34-2.56c.04-.2-.05-.4-.22-.5l-2.22-1.52v-2.96l2.22-1.52c.17-.1.26-.3.22-.5l-.34-2.56 2.17-1.91 2.53.59c.21.04.42-.04.53-.21l1.57-2.36zm-1.97 6.51a3.5 3.5 0 107 0 3.5 3.5 0 00-7 0z" />
    </svg>
  );
}

function UserIcon({ active }: { active: boolean }) {
  return active ? (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M17.863 13.44c1.477 1.582 2.31 3.7 2.31 5.56 0 .317-.027.633-.08.944.53.14 1.085.25 1.667.326.132-.406.2-.835.2-1.27 0-2.386-1.063-4.527-2.75-5.926-.537.895-1.237 1.667-2.107 2.27-.09.08-.177.158-.262.242-.326.337-.626.707-.888 1.106.568.34 1.067.772 1.47 1.248.072.086.143.173.21.263-.223.133-.46.236-.7.326.066-.298.1-.607.1-.923 0-1.27-.374-2.458-1.02-3.464.2-.55.4-1.09.59-1.603zM5.5 16.5c0-.828.672-1.5 1.5-1.5h3c.828 0 1.5.672 1.5 1.5v.5c0 .828-.672 1.5-1.5 1.5H7c-.828 0-1.5-.672-1.5-1.5v-.5zM9 12c-1.933 0-3.5-1.567-3.5-3.5S7.067 5 9 5s3.5 1.567 3.5 3.5S10.933 12 9 12z" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M5.651 19h12.698c-.337-1.8-1.023-3.21-1.945-4.19C15.318 13.65 13.838 13 12 13s-3.317.65-4.404 1.81c-.922.98-1.608 2.39-1.945 4.19zm.486-5.56C7.627 11.85 9.648 11 12 11s4.373.85 5.863 2.44c1.477 1.58 2.366 3.8 2.366 6.31 0 .317-.027.633-.08.944-.53.14-1.085.25-1.667.326-.132-.406-.2-.835-.2-1.27 0-2.386-1.063-4.527-2.75-5.926C14.87 12.09 13.53 11.6 12 11.6s-2.87.49-4.132 1.624c-1.687 1.4-2.75 3.54-2.75 5.926 0 .435-.068.864-.2 1.27-.582-.076-1.138-.186-1.668-.326-.053-.31-.08-.627-.08-.944 0-2.51.889-4.73 2.366-6.31zm1.363-3.19c0-2.41 2.01-4.36 4.5-4.36s4.5 1.95 4.5 4.36c0 2.41-2.01 4.36-4.5 4.36s-4.5-1.95-4.5-4.36zM12 3c-3.51 0-6.5 2.84-6.5 6.75 0 3.91 2.99 6.75 6.5 6.75s6.5-2.84 6.5-6.75C18.5 5.84 15.51 3 12 3z" /></svg>
  );
}
