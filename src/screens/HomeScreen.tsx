import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { useVenueData } from '../state/VenueDataContext';
import { Card, Pill, Screen } from '../ui/components';
import { colors } from '../ui/theme';

export function HomeScreen() {
  const { zones, suggestions } = useVenueData();

  return (
    <Screen title="Smart Venue Companion">
      <Text style={{ color: colors.muted, marginBottom: 12 }}>
        Live crowd levels + quick navigation suggestions.
      </Text>

      <Text style={{ color: colors.text, fontWeight: '700', marginBottom: 8 }}>
        Crowd status
      </Text>
      <FlatList
        data={zones}
        keyExtractor={z => z.id}
        ListEmptyComponent={
          <Card
            title="No crowd zones yet"
            subtitle="Add documents in Firestore → crowdZones/*"
          />
        }
        renderItem={({ item }) => (
          <Card
            title={item.name}
            subtitle="Tap Map for suggestions"
            right={<Pill label={item.level.toUpperCase()} tone={item.level} />}
          />
        )}
      />

      <View style={{ height: 10 }} />

      <Text style={{ color: colors.text, fontWeight: '700', marginBottom: 8 }}>
        Navigation help (simple)
      </Text>
      {suggestions.map(s => (
        <Card key={s.id} title={s.label} subtitle={s.detail} />
      ))}
    </Screen>
  );
}

