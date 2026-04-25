export type CrowdLevel = 'low' | 'medium' | 'high';

export type CrowdZone = {
  id: string;
  name: string;
  level: CrowdLevel;
  updatedAt?: number;
};

export type WaitTimeItem = {
  id: string;
  name: string;
  wait: number;
  type?: 'food' | 'restroom' | 'other';
  updatedAt?: number;
};

export type AlertPriority = 'low' | 'medium' | 'high';

export type AlertItem = {
  id: string;
  title: string;
  message: string;
  priority: AlertPriority;
  createdAt?: number;
};

export type NavSuggestion = {
  id: string;
  label: string;
  detail?: string;
};

