'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/', label: 'Home', icon: HomeIcon, activeIcon: HomeFillIcon },
  { href: '/search', label: 'Search', icon: SearchIcon, activeIcon: SearchFillIcon },
  { href: '/notifications', label: 'Notifications', icon: BellIcon, activeIcon: BellFillIcon },
  { href: '/messages', label: 'Messages', icon: EnvelopeIcon, activeIcon: EnvelopeFillIcon },
  { href: '/features', label: 'Features', icon: SlidersIcon, activeIcon: SlidersIcon },
  { href: '/profile', label: 'Profile', icon: UserIcon, activeIcon: UserFillIcon },
];

export default function BottomBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 lg:hidden bg-white/90 dark:bg-black/90 backdrop-blur border-t border-gray-200 dark:border-gray-800 z-50 safe-area-bottom">
      <div className="flex items-center justify-around h-14">
        {TABS.map(tab => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center h-full px-3 min-w-[48px] ${
                isActive ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              {isActive ? <tab.activeIcon /> : <tab.icon />}
              <span className={`text-[10px] mt-0.5 ${isActive ? 'font-bold' : ''}`}>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M21.591 7.146L12.52 1.157c-.316-.21-.724-.21-1.04 0l-9.071 5.99c-.26.173-.409.456-.409.757v13.183c0 .502.418.913.929.913h5.143c.511 0 .929-.411.929-.913v-7.075h3.998v7.075c0 .502.418.913.929.913h5.143c.511 0 .929-.411.929-.913V7.903c0-.301-.149-.584-.409-.757z" />
    </svg>
  );
}

function HomeFillIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M21.591 7.146L12.52 1.157c-.316-.21-.724-.21-1.04 0l-9.071 5.99c-.26.173-.409.456-.409.757v13.183c0 .502.418.913.929.913h5.143c.511 0 .929-.411.929-.913v-7.075h3.998v7.075c0 .502.418.913.929.913h5.143c.511 0 .929-.411.929-.913V7.903c0-.301-.149-.584-.409-.757z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z" />
    </svg>
  );
}

function SearchFillIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M19.993 9.042C19.48 5.017 16.054 2 11.996 2s-7.49 3.021-7.999 7.051L2.866 18H7.1c.463 2.282 2.481 4 4.9 4s4.435-1.718 4.9-4h4.236l-1.143-8.958zM12 20c-1.306 0-2.417-.835-2.829-2h5.658c-.412 1.165-1.522 2-2.829 2zm-6.866-4l.847-6.698C6.364 6.272 8.941 4 11.996 4s5.627 2.268 6.013 5.295L18.856 16H5.134z" />
    </svg>
  );
}

function BellFillIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M11.996 2c-4.062 0-7.49 3.021-7.999 7.051L2.866 18H7.1c.463 2.282 2.481 4 4.9 4s4.435-1.718 4.9-4h4.236l-1.143-8.958C19.48 5.017 16.054 2 11.996 2zM9.171 18h5.658c-.412 1.165-1.523 2-2.829 2s-2.417-.835-2.829-2z" />
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M1.998 5.5c0-1.381 1.119-2.5 2.5-2.5h15c1.381 0 2.5 1.119 2.5 2.5v13c0 1.381-1.119 2.5-2.5 2.5h-15c-1.381 0-2.5-1.119-2.5-2.5v-13zm2.5-.5c-.276 0-.5.224-.5.5v2.764l8 3.636 8-3.636V5.5c0-.276-.224-.5-.5-.5h-15zm15.5 5.463l-8 3.636-8-3.636V18.5c0 .276.224.5.5.5h15c.276 0 .5-.224.5-.5v-8.037z" />
    </svg>
  );
}

function EnvelopeFillIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M1.998 4.499c0-.828.671-1.499 1.5-1.499h17c.828 0 1.5.671 1.5 1.499v2.858l-10 4.545-10-4.547V4.499zm0 5.053V19.5c0 .828.671 1.5 1.5 1.5h17c.828 0 1.5-.672 1.5-1.5V9.554l-10 4.545-10-4.547z" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M4.5 3.75a.75.75 0 0 0-.75.75v4.5h3V4.5a.75.75 0 0 0-.75-.75h-1.5Zm5.25.75v4.5h3V4.5a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75Zm5.25 0v4.5h3V4.5a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75ZM4.5 13.5a.75.75 0 0 0-.75.75v4.5h3v-4.5a.75.75 0 0 0-.75-.75h-1.5Zm5.25.75a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 .75.75v4.5h-3v-4.5Zm5.25.75a.75.75 0 0 0-.75.75v4.5h3v-4.5a.75.75 0 0 0-.75-.75h-1.5Z" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M5.651 19h12.698c-.337-1.8-1.023-3.21-1.945-4.19C15.318 13.65 13.838 13 12 13s-3.317.65-4.404 1.81c-.922.98-1.608 2.39-1.945 4.19zm.486-5.56C7.627 11.85 9.648 11 12 11s4.373.85 5.863 2.44c1.477 1.58 2.366 3.8 2.366 6.31 0 .317-.027.633-.08.944-.53.14-1.085.25-1.667.326-.132-.406-.2-.835-.2-1.27 0-2.386-1.063-4.527-2.75-5.926C14.87 12.09 13.53 11.6 12 11.6s-2.87.49-4.132 1.624c-1.687 1.4-2.75 3.54-2.75 5.926 0 .435-.068.864-.2 1.27-.582-.076-1.138-.186-1.668-.326-.053-.31-.08-.627-.08-.944 0-2.51.889-4.73 2.366-6.31zm1.363-3.19c0-2.41 2.01-4.36 4.5-4.36s4.5 1.95 4.5 4.36c0 2.41-2.01 4.36-4.5 4.36s-4.5-1.95-4.5-4.36zM12 3c-3.51 0-6.5 2.84-6.5 6.75 0 3.91 2.99 6.75 6.5 6.75s6.5-2.84 6.5-6.75C18.5 5.84 15.51 3 12 3z" />
    </svg>
  );
}

function UserFillIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor">
      <path d="M17.863 13.44c1.477 1.582 2.31 3.7 2.31 5.56 0 .317-.027.633-.08.944.53.14 1.085.25 1.667.326.132-.406.2-.835.2-1.27 0-2.386-1.063-4.527-2.75-5.926-.537.895-1.237 1.667-2.107 2.27-.09.08-.177.158-.262.242-.326.337-.626.707-.888 1.106.568.34 1.067.772 1.47 1.248.072.086.143.173.21.263-.223.133-.46.236-.7.326.066-.298.1-.607.1-.923 0-1.27-.374-2.458-1.02-3.464.2-.55.4-1.09.59-1.603zM5.5 16.5c0-.828.672-1.5 1.5-1.5h3c.828 0 1.5.672 1.5 1.5v.5c0 .828-.672 1.5-1.5 1.5H7c-.828 0-1.5-.672-1.5-1.5v-.5zM9 12c-1.933 0-3.5-1.567-3.5-3.5S7.067 5 9 5s3.5 1.567 3.5 3.5S10.933 12 9 12z" />
    </svg>
  );
}
