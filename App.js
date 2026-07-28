import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, ActivityIndicator, Text } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { initDatabase } from './src/database/db';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [dbLoaded, setDbLoaded] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function setup() {
      try {
        await initDatabase();
        setDbLoaded(true);
      } catch (err) {
        console.error("Error initializing database", err);
        setError(err.toString());
      }
    }
    setup();
  }, []);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ color: 'red', fontWeight: 'bold', fontSize: 18, marginBottom: 10 }}>Error de Inicialización:</Text>
        <Text style={{ textAlign: 'center' }}>{error}</Text>
      </View>
    );
  }

  if (!dbLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#b8860b" />
        <Text style={{ marginTop: 10, color: '#666' }}>Cargando Base de Datos...</Text>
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
