import React from 'react';
import type { AlertItem, CrowdZone, NavSuggestion, WaitTimeItem } from './types';

export type VenueDataState = {
  zones: CrowdZone[];
  waitTimes: WaitTimeItem[];
  alerts: AlertItem[];
  suggestions: NavSuggestion[];
  lastSyncAt?: number;
};

export const VenueDataContext = React.createContext<VenueDataState | null>(null);

export function useVenueData() {
  const ctx = React.useContext(VenueDataContext);
  if (!ctx) {
    throw new Error('useVenueData must be used within VenueDataProvider');
  }
  return ctx;
}

