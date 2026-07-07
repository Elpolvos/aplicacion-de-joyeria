import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Button, TouchableOpacity, Alert } from 'react-native';
import { getProductos, deleteProducto } from '../database/authService';
import { useIsFocused } from '@react-navigation/native';

export default function AdminDashboard({ navigation }) {
  const [productos, setProductos] = useState([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      loadProductos();
    }
  }, [isFocused]);

  const loadProductos = async () => {
    const data = await getProductos();
    setProductos(data);
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Eliminar',
      '¿Estás seguro de eliminar este producto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await deleteProducto(id);
            loadProductos();
          }
        }
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.productRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.nombre}</Text>
        <Text numberOfLines={1} style={styles.desc}>{item.descripcion}</Text>
        <Text>Stock: {item.cantidad_disponible} | ${item.precio_base}</Text>
      </View>
      <View style={styles.actions}>
        <Button title="Edit" onPress={() => navigation.navigate('ProductForm', { producto: item })} />
        <Button title="Del" color="red" onPress={() => handleDelete(item.id_producto)} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Panel Admin</Text>
        <View style={{ flexDirection: 'row', gap: 5 }}>
            <Button title="Usuarios" color="orange" onPress={() => navigation.navigate('UserManagement')} />
            <Button title="+" onPress={() => navigation.navigate('ProductForm')} />
            <Button title="LogOut" color="gray" onPress={() => navigation.replace('Login')} />
        </View>
      </View>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id_producto.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#f8f9fa'
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  list: {
    padding: 10,
  },
  productRow: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  desc: {
    color: '#666',
    fontSize: 12
  },
  actions: {
    flexDirection: 'row',
    gap: 5,
  }
});
