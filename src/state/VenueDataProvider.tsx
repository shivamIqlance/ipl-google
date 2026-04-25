import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import messaging from '@react-native-firebase/messaging';
import React from 'react';
import { VenueDataContext, type VenueDataState } from './VenueDataContext';
import type { AlertItem, CrowdLevel, CrowdZone, WaitTimeItem } from './types';

function asMillis(ts: any): number | undefined {
  if (!ts) return undefined;
  if (typeof ts === 'number') return ts;
  if (typeof ts?.toMillis === 'function') return ts.toMillis();
  return undefined;
}

function normalizeCrowdLevel(value: unknown): CrowdLevel {
  if (value === 'low' || value === 'medium' || value === 'high') return value;
  return 'low';
}

function defaultSuggestions(): VenueDataState['suggestions'] {
  return [
    { id: 'best-entry', label: 'Best entry: Gate C' },
    { id: 'nearest-restroom', label: 'Nearest restroom: 50m' },
  ];
}

const initialState: VenueDataState = {
  zones: [],
  waitTimes: [],
  alerts: [],
  suggestions: defaultSuggestions(),
};

export function VenueDataProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<VenueDataState>(initialState);

  React.useEffect(() => {
    const sub = auth().onAuthStateChanged(u => {
      if (!u) {
        auth().signInAnonymously().catch(() => {});
      }
    });
    return sub;
  }, []);

  React.useEffect(() => {
    // FCM: for MVP we just request permission and fetch token (no backend registration yet).
    const init = async () => {
      try {
        await messaging().requestPermission();
        await messaging().getToken();
      } catch {
        // ignore for MVP
      }
    };
    init();

    const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
      const title = remoteMessage.notification?.title ?? 'New alert';
      const message = remoteMessage.notification?.body ?? 'Check venue updates';

      setState(prev => ({
        ...prev,
        alerts: [
          {
            id: `push-${remoteMessage.messageId ?? Date.now()}`,
            title,
            message,
            priority: 'high',
            createdAt: Date.now(),
          },
          ...prev.alerts,
        ],
      }));
    });

    return unsubscribeOnMessage;
  }, []);

  React.useEffect(() => {
    const zonesUnsub = firestore()
      .collection('crowdZones')
      .onSnapshot(snap => {
        const zones: CrowdZone[] = snap.docs.map(d => {
          const data = d.data() as any;
          return {
            id: d.id,
            name: String(data?.name ?? d.id),
            level: normalizeCrowdLevel(data?.level),
            updatedAt: asMillis(data?.updatedAt),
          };
        });

        setState(prev => ({
          ...prev,
          zones,
          lastSyncAt: Date.now(),
        }));
      });

    const waitTimesUnsub = firestore()
      .collection('waitTimes')
      .onSnapshot(snap => {
        const items: WaitTimeItem[] = snap.docs
          .map(d => {
            const data = d.data() as any;
            const wait = Number(data?.wait ?? 0);
            return {
              id: d.id,
              name: String(data?.name ?? d.id),
              wait: Number.isFinite(wait) ? wait : 0,
              type: data?.type,
              updatedAt: asMillis(data?.updatedAt),
            };
          })
          .sort((a, b) => a.wait - b.wait);

        setState(prev => ({
          ...prev,
          waitTimes: items,
          lastSyncAt: Date.now(),
        }));
      });

    const alertsUnsub = firestore()
      .collection('alerts')
      .orderBy('createdAt', 'desc')
      .limit(50)
      .onSnapshot(snap => {
        const alerts: AlertItem[] = snap.docs.map(d => {
          const data = d.data() as any;
          return {
            id: d.id,
            title: String(data?.title ?? 'Alert'),
            message: String(data?.message ?? ''),
            priority:
              data?.priority === 'low' ||
              data?.priority === 'medium' ||
              data?.priority === 'high'
                ? data.priority
                : 'medium',
            createdAt: asMillis(data?.createdAt),
          };
        });

        setState(prev => ({
          ...prev,
          alerts,
          lastSyncAt: Date.now(),
        }));
      });

    return () => {
      zonesUnsub();
      waitTimesUnsub();
      alertsUnsub();
    };
  }, []);

  return (
    <VenueDataContext.Provider value={state}>
      {children}
    </VenueDataContext.Provider>
  );
}

