import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface Feature {
  id: string;
  label: string;
  description: string;
  category: 'media' | 'ui' | 'privacy' | 'developer' | 'platform';
  enabled: boolean;
}

interface FeatureContextType {
  features: Feature[];
  toggleFeature: (id: string) => void;
  isEnabled: (id: string) => boolean;
}

const ALL_FEATURES: Feature[] = [
  { id: 'download-videos', label: 'Download Videos', description: 'Download videos even from private accounts', category: 'media', enabled: false },
  { id: 'auto-highest-quality', label: 'Auto Load Photos in Highest Quality', description: 'Automatically load photos in highest quality', category: 'media', enabled: false },
  { id: 'save-tweet-image', label: 'Save Tweet as Image', description: 'Save tweets as images', category: 'media', enabled: false },
  { id: 'video-zoom', label: 'Video Zoom', description: 'Zoom on videos', category: 'media', enabled: false },
  { id: 'disable-video-caption', label: 'Disable Video Captions', description: 'Remove caption overlay from videos', category: 'media', enabled: false },
  { id: 'voice-tweets-dms', label: 'Voice Tweets & DMs', description: 'Send voice messages', category: 'media', enabled: false },
  { id: 'custom-tab-bar', label: 'Custom Tab Bar', description: 'Customize navigation tab bar', category: 'ui', enabled: false },
  { id: 'theme', label: 'Theme (Twitter Blue)', description: 'Custom accent color themes', category: 'ui', enabled: false },
  { id: 'font-changer', label: 'Font Changer', description: 'Change the app font', category: 'ui', enabled: false },
  { id: 'padlock', label: 'Padlock', description: 'Privacy padlock indicator', category: 'ui', enabled: false },
  { id: 'new-dm-search-ui', label: 'New DM Search UI', description: 'Enable new DM search interface', category: 'ui', enabled: false },
  { id: 'disable-edge-to-edge', label: 'Disable Edge-to-Edge', description: 'Use old tweet style', category: 'ui', enabled: false },
  { id: 'hide-spaces-bar', label: 'Hide Spaces Bar', description: 'Remove Spaces bar', category: 'ui', enabled: false },
  { id: 'hide-topics-tweets', label: 'Hide Topics', description: 'Hide topic-based suggestions', category: 'ui', enabled: false },
  { id: 'disable-rtl', label: 'Disable RTL', description: 'Disable right-to-left layout', category: 'ui', enabled: false },
  { id: 'translate-bio', label: 'Translate Bio', description: 'Add translate button to bios', category: 'ui', enabled: false },
  { id: 'reader-mode', label: 'Reader Mode', description: 'Reader mode for threads', category: 'ui', enabled: false },
  { id: 'copy-profile-info', label: 'Copy Profile Info', description: 'One-click copy profile info', category: 'ui', enabled: false },
  { id: 'no-history', label: 'No History', description: "Don't save browsing history", category: 'privacy', enabled: false },
  { id: 'undo-tweet', label: 'Undo Tweet', description: 'Undo a sent tweet within seconds', category: 'privacy', enabled: false },
  { id: 'twitter-circle', label: 'Twitter Circle', description: 'Post to a private circle', category: 'privacy', enabled: false },
  { id: 'confirm-tweet', label: 'Confirm on Tweet', description: 'Confirm before posting', category: 'privacy', enabled: false },
  { id: 'confirm-like', label: 'Confirm on Like', description: 'Confirm before liking', category: 'privacy', enabled: false },
  { id: 'confirm-follow', label: 'Confirm on Follow', description: 'Confirm before following', category: 'privacy', enabled: false },
  { id: 'hide-promoted-tweets', label: 'Hide Promoted Tweets', description: 'Hide ads from timeline', category: 'privacy', enabled: false },
  { id: 'flex-debug', label: 'FLEX Debugger', description: 'Enable FLEX debugger', category: 'developer', enabled: false },
  { id: 'always-safari', label: 'Always Open in Safari', description: 'Open links in Safari (iOS)', category: 'platform', enabled: false },
];

const FeatureContext = createContext<FeatureContextType | undefined>(undefined);

export function FeatureProvider({ children }: { children: ReactNode }) {
  const [features, setFeatures] = useState<Feature[]>(ALL_FEATURES);

  const toggleFeature = useCallback((id: string) => {
    setFeatures(prev => prev.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f));
  }, []);

  const isEnabled = useCallback((id: string) => {
    return features.find(f => f.id === id)?.enabled ?? false;
  }, [features]);

  return (
    <FeatureContext.Provider value={{ features, toggleFeature, isEnabled }}>
      {children}
    </FeatureContext.Provider>
  );
}

export function useFeatures() {
  const ctx = useContext(FeatureContext);
  if (!ctx) throw new Error('useFeatures must be used within FeatureProvider');
  return ctx;
}

export const FEATURE_CATEGORIES = [
  { key: 'media' as const, label: 'Media', icon: '🎬' },
  { key: 'ui' as const, label: 'UI Customization', icon: '🎨' },
  { key: 'privacy' as const, label: 'Privacy & Behavior', icon: '🔒' },
  { key: 'developer' as const, label: 'Developer Tools', icon: '⚙️' },
  { key: 'platform' as const, label: 'Platform', icon: '📱' },
];
