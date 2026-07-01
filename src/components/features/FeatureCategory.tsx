'use client';

import { Feature } from '@/lib/store/features';
import ToggleSwitch from './ToggleSwitch';

interface FeatureCategoryProps {
  label: string;
  icon: string;
  features: Feature[];
  onToggle: (id: string) => void;
}

export default function FeatureCategory({ label, icon, features, onToggle }: FeatureCategoryProps) {
  if (features.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className="text-lg">{icon}</span>
        <h3 className="text-base font-bold text-gray-900 dark:text-white">{label}</h3>
        <span className="text-xs text-gray-500 dark:text-gray-400 ml-auto">
          {features.filter(f => f.enabled).length}/{features.length}
        </span>
      </div>
      <div className="space-y-1">
        {features.map(feature => (
          <div
            key={feature.id}
            className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <ToggleSwitch
              enabled={feature.enabled}
              onChange={() => onToggle(feature.id)}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {feature.label}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
