'use client';

import { useFeatures } from '@/lib/store/FeatureContext';
import { useCallback, useRef } from 'react';

interface SaveTweetImageProps {
  tweetElement: HTMLDivElement | null;
}

export function useSaveTweetAsImage() {
  const { isEnabled } = useFeatures();

  const saveTweet = useCallback(async (element: HTMLElement | null) => {
    if (!isEnabled('save-tweet-image') || !element) return;

    try {
      const html2canvas = (await import('html2canvas')).default;
      const canvas = await html2canvas(element, {
        backgroundColor: document.documentElement.classList.contains('dark') ? '#000' : '#fff',
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = 'tweet.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch {
      alert('Failed to save tweet as image. Try a screenshot instead.');
    }
  }, [isEnabled('save-tweet-image')]);

  return saveTweet;
}
