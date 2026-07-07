import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import UserDashboard from '../screens/UserDashboard';
import AdminDashboard from '../screens/AdminDashboard';
import ProductForm from '../screens/ProductForm';
import UserManagementScreen from '../screens/UserManagementScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="UserDashboard" component={UserDashboard} options={{ title: 'Catálogo' }} />
      <Stack.Screen name="AdminDashboard" component={AdminDashboard} options={{ title: 'Administración' }} />
      <Stack.Screen name="ProductForm" component={ProductForm} options={{ title: 'Producto' }} />
      <Stack.Screen name="UserManagement" component={UserManagementScreen} options={{ title: 'Usuarios' }} />
    </Stack.Navigator>
  );
}
