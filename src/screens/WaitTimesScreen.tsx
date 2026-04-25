import React from 'react';
import { FlatList, Text } from 'react-native';
import { useVenueData } from '../state/VenueDataContext';
import { Card, Screen } from '../ui/components';
import { colors } from '../ui/theme';

export function WaitTimesScreen() {
  const { waitTimes } = useVenueData();

  return (
    <Screen title="Wait Times">
      <Text style={{ color: colors.muted, marginBottom: 12 }}>
        Sorted by shortest wait.
      </Text>

      <FlatList
        data={waitTimes}
        keyExtractor={w => w.id}
        ListEmptyComponent={
          <Card
            title="No wait times yet"
            subtitle="Add documents in Firestore → waitTimes/*"
          />
        }
        renderItem={({ item }) => (
          <Card
            title={item.name}
            subtitle={item.type ? item.type : undefined}
            right={
              <Text style={{ color: colors.text, fontWeight: '800' }}>
                {Math.max(0, Math.round(item.wait))} min
              </Text>
            }
          />
        )}
      />
    </Screen>
  );
}

