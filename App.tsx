/**
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { VenueDataProvider } from './src/state/VenueDataProvider';
import { RootTabs } from './src/navigation/RootTabs';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <VenueDataProvider>
        <NavigationContainer>
          <RootTabs />
        </NavigationContainer>
      </VenueDataProvider>
    </SafeAreaProvider>
  );
}

export default App;
