import React from 'react';
import { FlatList, Text } from 'react-native';
import { useVenueData } from '../state/VenueDataContext';
import { Card, Pill, Screen } from '../ui/components';
import { colors } from '../ui/theme';

export function MapScreen() {
  const { zones, suggestions } = useVenueData();

  const crowded = [...zones].sort((a, b) => {
    const rank = (l: string) => (l === 'high' ? 2 : l === 'medium' ? 1 : 0);
    return rank(b.level) - rank(a.level);
  });

  return (
    <Screen title="Map (MVP)">
      <Text style={{ color: colors.muted, marginBottom: 12 }}>
        MVP starts with a list “heatmap”. Later you can replace this with a real
        map/heat overlay.
      </Text>

      <Text style={{ color: colors.text, fontWeight: '700', marginBottom: 8 }}>
        Hotspots
      </Text>
      <FlatList
        data={crowded}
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
            subtitle="Live"
            right={<Pill label={item.level.toUpperCase()} tone={item.level} />}
          />
        )}
      />

      <Text
        style={{
          color: colors.text,
          fontWeight: '700',
          marginBottom: 8,
          marginTop: 12,
        }}
      >
        Suggested routes (simple)
      </Text>
      {suggestions.map(s => (
        <Card key={s.id} title={s.label} subtitle={s.detail} />
      ))}
    </Screen>
  );
}

