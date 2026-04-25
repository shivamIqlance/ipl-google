import React from 'react';
import { FlatList, Text } from 'react-native';
import { useVenueData } from '../state/VenueDataContext';
import { Card, Pill, Screen } from '../ui/components';
import { colors } from '../ui/theme';

export function AlertsScreen() {
  const { alerts } = useVenueData();

  return (
    <Screen title="Alerts">
      <Text style={{ color: colors.muted, marginBottom: 12 }}>
        Real-time alerts from Firestore (and foreground FCM).
      </Text>

      <FlatList
        data={alerts}
        keyExtractor={a => a.id}
        ListEmptyComponent={
          <Card
            title="No alerts yet"
            subtitle="Add documents in Firestore → alerts/*"
          />
        }
        renderItem={({ item }) => (
          <Card
            title={item.title}
            subtitle={item.message}
            right={<Pill label={item.priority.toUpperCase()} tone={item.priority} />}
          />
        )}
      />
    </Screen>
  );
}

