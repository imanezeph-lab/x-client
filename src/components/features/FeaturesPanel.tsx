'use client';

import { useFeatures } from '@/lib/store/FeatureContext';
import { FEATURE_CATEGORIES } from '@/lib/store/features';
import FeatureCategory from './FeatureCategory';

export default function FeaturesPanel() {
  const { features, toggleFeature } = useFeatures();

  return (
    <div className="h-full overflow-y-auto">
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur border-b border-gray-200 dark:border-gray-800 px-4 py-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Features</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          Toggle custom features on and off
        </p>
      </div>
      <div className="p-4">
        {FEATURE_CATEGORIES.map(cat => (
          <FeatureCategory
            key={cat.key}
            label={cat.label}
            icon={cat.icon}
            features={features.filter(f => f.category === cat.key)}
            onToggle={toggleFeature}
          />
        ))}
      </div>
    </div>
  );
}
