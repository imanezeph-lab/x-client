export interface Feature {
  id: string;
  label: string;
  description: string;
  category: FeatureCategory;
  enabled: boolean;
}

export type FeatureCategory = 'media' | 'ui' | 'privacy' | 'developer' | 'platform';

export const ALL_FEATURES: Feature[] = [
  // Media
  { id: 'download-videos', label: 'Download Videos', description: 'Download videos even from private accounts', category: 'media', enabled: false },
  { id: 'auto-highest-quality', label: 'Auto Load Photos in Highest Quality', description: 'Automatically load photos in highest quality available', category: 'media', enabled: false },
  { id: 'save-tweet-image', label: 'Save Tweet as Image', description: 'Save tweets as images with one click', category: 'media', enabled: false },
  { id: 'video-zoom', label: 'Video Zoom Feature', description: 'Pinch-to-zoom on videos', category: 'media', enabled: false },
  { id: 'disable-video-caption', label: 'Disable Video Layer Caption', description: 'Remove captions from video overlay', category: 'media', enabled: false },
  { id: 'voice-tweets-dms', label: 'Enable Voice Tweets & Voice Messages in DM', description: 'Send voice tweets and voice messages in DMs', category: 'media', enabled: false },

  // UI
  { id: 'custom-tab-bar', label: 'Custom Tab Bar', description: 'Customize your navigation tab bar', category: 'ui', enabled: false },
  { id: 'theme', label: 'Theme (Twitter Blue)', description: 'Custom themes including Twitter Blue', category: 'ui', enabled: false },
  { id: 'font-changer', label: 'Font Changer', description: 'Change the app font', category: 'ui', enabled: false },
  { id: 'padlock', label: 'Padlock', description: 'Additional privacy padlock indicator', category: 'ui', enabled: false },
  { id: 'new-dm-search-ui', label: 'Enable New DM Search UI', description: 'Enable the new DM search interface', category: 'ui', enabled: false },
  { id: 'disable-edge-to-edge', label: 'Disable Edge-to-Edge Tweet Style', description: 'Use old tweet style instead of edge-to-edge', category: 'ui', enabled: false },
  { id: 'hide-spaces-bar', label: 'Hide Spaces Bar', description: 'Remove the Spaces bar from the UI', category: 'ui', enabled: false },
  { id: 'hide-topics-tweets', label: 'Hide Topics Tweet Feature', description: 'Hide topic-based tweet suggestions', category: 'ui', enabled: false },
  { id: 'disable-rtl', label: 'Disable RTL', description: 'Disable right-to-left text layout', category: 'ui', enabled: false },
  { id: 'translate-bio', label: 'Translate Bio', description: 'Add translate button to user bios', category: 'ui', enabled: false },
  { id: 'reader-mode', label: 'Reader Mode Feature', description: 'Reader mode for long tweet threads', category: 'ui', enabled: false },
  { id: 'copy-profile-info', label: 'Copy Profile Information', description: 'One-click copy profile info', category: 'ui', enabled: false },

  // Privacy & Behavior
  { id: 'no-history', label: 'No History Feature', description: 'Don\'t save browsing history', category: 'privacy', enabled: false },
  { id: 'undo-tweet', label: 'Undo Tweet Feature', description: 'Undo a sent tweet within a few seconds', category: 'privacy', enabled: false },
  { id: 'twitter-circle', label: 'Twitter Circle Feature', description: 'Post to a private circle of followers', category: 'privacy', enabled: false },
  { id: 'confirm-tweet', label: 'Confirm Alert on Tweet', description: 'Show confirmation when hitting the tweet button', category: 'privacy', enabled: false },
  { id: 'confirm-like', label: 'Confirm Alert on Like', description: 'Show confirmation when liking a tweet', category: 'privacy', enabled: false },
  { id: 'confirm-follow', label: 'Confirm Alert on Follow', description: 'Show confirmation when following someone', category: 'privacy', enabled: false },
  { id: 'hide-promoted-tweets', label: 'Hide Promoted Tweets', description: 'Hide promoted/ads from the timeline', category: 'privacy', enabled: false },

  // Developer
  { id: 'flex-debug', label: 'FLEX Debugging Tool', description: 'Enable FLEX debugger for development', category: 'developer', enabled: false },

  // Platform
  { id: 'always-safari', label: 'Always Open in Safari', description: 'Open all links in Safari (iOS)', category: 'platform', enabled: false },
];

export const FEATURE_CATEGORIES: { key: FeatureCategory; label: string; icon: string }[] = [
  { key: 'media', label: 'Media', icon: '🎬' },
  { key: 'ui', label: 'UI Customization', icon: '🎨' },
  { key: 'privacy', label: 'Privacy & Behavior', icon: '🔒' },
  { key: 'developer', label: 'Developer Tools', icon: '⚙️' },
  { key: 'platform', label: 'Platform', icon: '📱' },
];
