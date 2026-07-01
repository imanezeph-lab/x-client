'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ALL_FEATURES, Feature } from './features';

interface FeatureContextType {
  features: Feature[];
  toggleFeature: (id: string) => void;
  isEnabled: (id: string) => boolean;
}

const FeatureContext = createContext<FeatureContextType | undefined>(undefined);

export function FeatureProvider({ children }: { children: ReactNode }) {
  const [features, setFeatures] = useState<Feature[]>(ALL_FEATURES);

  const toggleFeature = useCallback((id: string) => {
    setFeatures(prev =>
      prev.map(f => (f.id === id ? { ...f, enabled: !f.enabled } : f))
    );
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
