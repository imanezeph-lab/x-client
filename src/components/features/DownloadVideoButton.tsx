'use client';

import { useFeatures } from '@/lib/store/FeatureContext';

interface DownloadVideoButtonProps {
  videoUrl: string;
  filename?: string;
}

export default function DownloadVideoButton({ videoUrl, filename }: DownloadVideoButtonProps) {
  const { isEnabled } = useFeatures();

  if (!isEnabled('download-videos')) return null;

  const handleDownload = async () => {
    try {
      const response = await fetch(videoUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename || 'video.mp4';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      const a = document.createElement('a');
      a.href = videoUrl;
      a.download = filename || 'video.mp4';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors"
      title="Download video"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M12 16.5l-5-5h3.5V4h3v7.5H17l-5 5zM5 18.5v2h14v-2H5z" />
      </svg>
    </button>
  );
}
