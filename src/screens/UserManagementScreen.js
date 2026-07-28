import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Button, Alert, TouchableOpacity } from 'react-native';
import { getUsuariosConCompras, banearUsuario, eliminarUsuario } from '../database/authService';

export default function UserManagementScreen({ navigation }) {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    loadUsuarios();
  }, []);

  const loadUsuarios = async () => {
    const data = await getUsuariosConCompras();
    setUsuarios(data);
  };

  const handleBan = (id, tipo) => {
    let dias = 0;
    if (tipo === 'temporal') {
        // Para este ejemplo, ban de 7 días
        dias = 7;
    }

    Alert.alert(
      'Confirmar Baneo',
      `¿Deseas aplicar un baneo ${tipo} a este usuario?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: async () => {
            await banearUsuario(id, tipo, dias);
            loadUsuarios();
          }
        }
      ]
    );
  };

  const handleUnban = async (id) => {
    await banearUsuario(id, 'activo');
    loadUsuarios();
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Eliminar Cuenta',
      '¿Estás seguro de eliminar permanentemente esta cuenta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await eliminarUsuario(id);
            loadUsuarios();
          }
        }
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.userCard}>
      <View style={styles.userInfo}>
        <Text style={styles.email}>{item.email}</Text>
        <Text>Estado: <Text style={{fontWeight:'bold', color: item.estado === 'activo' ? 'green' : 'red'}}>{item.estado}</Text></Text>
        <Text>Pedidos: {item.total_pedidos || 0}</Text>
        <Text>Productos comprados: {item.total_productos_comprados || 0}</Text>
      </View>
      <View style={styles.actions}>
        {item.estado === 'activo' ? (
            <>
                <Button title="Temp" color="orange" onPress={() => handleBan(item.id_usuario, 'temporal')} />
                <Button title="Perm" color="red" onPress={() => handleBan(item.id_usuario, 'permanente')} />
            </>
        ) : (
            <Button title="Activar" color="green" onPress={() => handleUnban(item.id_usuario)} />
        )}
        <Button title="X" color="black" onPress={() => handleDelete(item.id_usuario)} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id_usuario.toString()}
        renderItem={renderItem}
        ListHeaderComponent={<Text style={styles.header}>Gestión de Usuarios y Compras</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 20,
    textAlign: 'center'
  },
  userCard: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  userInfo: {
    flex: 1,
  },
  email: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5
  },
  actions: {
    flexDirection: 'column',
    gap: 5
  }
});
