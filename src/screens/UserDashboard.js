import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Image, Button } from 'react-native';
import { getProductos } from '../database/authService';

export default function UserDashboard({ navigation }) {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    loadProductos();
  }, []);

  const loadProductos = async () => {
    const data = await getProductos();
    setProductos(data);
  };

  const renderItem = ({ item }) => (
    <View style={styles.productCard}>
      <Image source={{ uri: item.imagen }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.nombre}</Text>
        <Text>{item.descripcion}</Text>
        <Text style={styles.price}>${item.precio_base}</Text>
        <Text>Material: {item.material}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Catálogo de Joyería</Text>
        <Button title="Cerrar Sesión" onPress={() => navigation.replace('Login')} />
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
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  list: {
    padding: 10,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    marginBottom: 15,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    padding: 10,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 14,
    color: 'green',
    fontWeight: 'bold',
    marginVertical: 4,
  }
});
