'use client';

import { useFeatures } from '@/lib/store/FeatureContext';

export function useConfirmAction(type: 'tweet' | 'like' | 'follow') {
  const { isEnabled } = useFeatures();

  const featureMap = {
    tweet: 'confirm-tweet',
    like: 'confirm-like',
    follow: 'confirm-follow',
  } as const;

  return (action: () => void) => {
    const featureId = featureMap[type];
    if (isEnabled(featureId)) {
      const messages = {
        tweet: 'Are you sure you want to post this tweet?',
        like: 'Are you sure you want to like this tweet?',
        follow: 'Are you sure you want to follow this user?',
      };
      if (window.confirm(messages[type])) {
        action();
      }
    } else {
      action();
    }
  };
}
