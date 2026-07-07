import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, ActivityIndicator } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { initDatabase } from './src/database/db';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [dbLoaded, setDbLoaded] = useState(false);

  useEffect(() => {
    async function setup() {
      try {
        await initDatabase();
        setDbLoaded(true);
      } catch (error) {
        console.error("Error initializing database", error);
      }
    }
    setup();
  }, []);

  if (!dbLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <AppNavigator />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
