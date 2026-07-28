import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Image, Button, TouchableOpacity } from 'react-native';
import { getProductos, toggleFavorito, esFavorito } from '../database/authService';

export default function UserDashboard({ route, navigation }) {
  const { user } = route.params;
  const [productos, setProductos] = useState([]);
  const [favoritos, setFavoritos] = useState({});

  useEffect(() => {
    loadProductos();
  }, []);

  const loadProductos = async () => {
    const data = await getProductos();
    setProductos(data);

    if (user.rol !== 'invitado') {
        const favs = {};
        for (const p of data) {
            favs[p.id_producto] = await esFavorito(user.id_usuario, p.id_producto);
        }
        setFavoritos(favs);
    }
  };

  const handleToggleFav = async (id_producto) => {
    const nuevoEstado = await toggleFavorito(user.id_usuario, id_producto);
    setFavoritos(prev => ({ ...prev, [id_producto]: nuevoEstado }));
  };

  const renderItem = ({ item }) => (
    <View style={styles.productCard}>
      <Image source={{ uri: item.imagen }} style={styles.image} />
      <View style={styles.info}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.name}>{item.nombre}</Text>
            {user.rol !== 'invitado' && (
                <TouchableOpacity onPress={() => handleToggleFav(item.id_producto)}>
                    <Text style={{ fontSize: 20 }}>{favoritos[item.id_producto] ? '❤️' : '🤍'}</Text>
                </TouchableOpacity>
            )}
        </View>
        <Text>{item.descripcion}</Text>
        <Text style={styles.price}>${item.precio_base}</Text>
        <Text>Material: {item.material}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
            <Text style={styles.title}>Joyas Preciosas</Text>
            <Text>Hola, {user.nombre}</Text>
        </View>
        <Button title="Salir" onPress={() => navigation.replace('Login')} />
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
    backgroundColor: '#fff8f0'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#b8860b'
  },
  list: {
    padding: 10,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginBottom: 15,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3,
    borderWidth: 1,
    borderColor: '#eee'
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
    color: '#8b4513',
    fontWeight: 'bold',
    marginVertical: 4,
  }
});
