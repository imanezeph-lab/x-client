'use client';

import { useEffect } from 'react';
import { useFeatures } from '@/lib/store/FeatureContext';

export default function FeatureEffects() {
  const { isEnabled } = useFeatures();

  useEffect(() => {
    const theme = isEnabled('theme');
    document.documentElement.classList.toggle('theme-twitter-blue', theme);
  }, [isEnabled('theme')]);

  useEffect(() => {
    const rtl = isEnabled('disable-rtl');
    document.documentElement.dir = rtl ? 'ltr' : 'auto';
  }, [isEnabled('disable-rtl')]);

  useEffect(() => {
    const readerMode = isEnabled('reader-mode');
    document.documentElement.classList.toggle('reader-mode', readerMode);
  }, [isEnabled('reader-mode')]);

  useEffect(() => {
    const fontChanger = isEnabled('font-changer');
    document.documentElement.classList.toggle('font-changed', fontChanger);
    if (fontChanger) {
      document.documentElement.style.setProperty('--font-family', 'Georgia, "Times New Roman", serif');
    } else {
      document.documentElement.style.setProperty('--font-family', 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif');
    }
  }, [isEnabled('font-changer')]);

  useEffect(() => {
    const edge = isEnabled('disable-edge-to-edge');
    document.documentElement.classList.toggle('no-edge-to-edge', edge);
  }, [isEnabled('disable-edge-to-edge')]);

  useEffect(() => {
    if (isEnabled('no-history')) {
      if (typeof window !== 'undefined') {
        history.pushState(null, '', location.href);
        const handler = () => history.pushState(null, '', location.href);
        window.addEventListener('popstate', handler);
        return () => window.removeEventListener('popstate', handler);
      }
    }
  }, [isEnabled('no-history')]);

  useEffect(() => {
    const disable = isEnabled('disable-video-caption');
    document.documentElement.classList.toggle('no-video-captions', disable);
  }, [isEnabled('disable-video-caption')]);

  useEffect(() => {
    const highQuality = isEnabled('auto-highest-quality');
    document.documentElement.classList.toggle('highest-quality', highQuality);
  }, [isEnabled('auto-highest-quality')]);

  return null;
}
