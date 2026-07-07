import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { login } from '../database/authService';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor llena todos los campos');
      return;
    }

    try {
      const user = await login(email, password);
      if (user) {
        if (user.rol === 'admin') {
          navigation.replace('AdminDashboard', { user });
        } else {
          navigation.replace('UserDashboard', { user });
        }
      } else {
        Alert.alert('Error', 'Credenciales incorrectas');
      }
    } catch (error) {
      Alert.alert('Acceso Denegado', error.message);
    }
  };

  const handleGuest = () => {
    navigation.replace('UserDashboard', { user: { rol: 'invitado', nombre: 'Invitado' } });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Joyeria App</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Iniciar Sesión" onPress={handleLogin} />
      <View style={{ marginVertical: 10 }}>
        <Button title="Entrar como Invitado" color="#666" onPress={handleGuest} />
      </View>
      <View style={styles.info}>
        <Text>Admin: admin@joyeria.com / admin123</Text>
        <Text>User: user@joyeria.com / user123</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  info: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#eef',
    borderRadius: 5,
  }
});
