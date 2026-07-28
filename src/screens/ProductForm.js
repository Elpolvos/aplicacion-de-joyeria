import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import { addProducto, updateProducto } from '../database/authService';

export default function ProductForm({ route, navigation }) {
  const existingProducto = route.params?.producto;

  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    categoria: '',
    material: '',
    precio_base: '',
    cantidad_disponible: '',
    imagen: 'https://via.placeholder.com/150'
  });

  useEffect(() => {
    if (existingProducto) {
      setForm({
        ...existingProducto,
        precio_base: existingProducto.precio_base.toString(),
        cantidad_disponible: existingProducto.cantidad_disponible.toString()
      });
    }
  }, [existingProducto]);

  const handleSave = async () => {
    // Basic validation
    if (!form.nombre || !form.precio_base || !form.cantidad_disponible) {
      Alert.alert('Error', 'Nombre, Precio y Stock son obligatorios');
      return;
    }

    const productoData = {
      ...form,
      precio_base: parseFloat(form.precio_base),
      cantidad_disponible: parseInt(form.cantidad_disponible)
    };

    try {
      if (existingProducto) {
        await updateProducto(existingProducto.id_producto, productoData);
        Alert.alert('Éxito', 'Producto actualizado');
      } else {
        await addProducto(productoData);
        Alert.alert('Éxito', 'Producto añadido');
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el producto');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nombre</Text>
      <TextInput style={styles.input} value={form.nombre} onChangeText={(v) => setForm({...form, nombre: v})} />

      <Text style={styles.label}>Descripción</Text>
      <TextInput style={styles.input} value={form.descripcion} onChangeText={(v) => setForm({...form, descripcion: v})} />

      <Text style={styles.label}>Categoría</Text>
      <TextInput style={styles.input} value={form.categoria} onChangeText={(v) => setForm({...form, categoria: v})} />

      <Text style={styles.label}>Material</Text>
      <TextInput style={styles.input} value={form.material} onChangeText={(v) => setForm({...form, material: v})} />

      <Text style={styles.label}>Precio Base</Text>
      <TextInput style={styles.input} value={form.precio_base} keyboardType="numeric" onChangeText={(v) => setForm({...form, precio_base: v})} />

      <Text style={styles.label}>Cantidad Disponible</Text>
      <TextInput style={styles.input} value={form.cantidad_disponible} keyboardType="numeric" onChangeText={(v) => setForm({...form, cantidad_disponible: v})} />

      <Text style={styles.label}>URL Imagen</Text>
      <TextInput style={styles.input} value={form.imagen} onChangeText={(v) => setForm({...form, imagen: v})} />

      <View style={{ marginVertical: 20 }}>
        <Button title={existingProducto ? "Actualizar" : "Guardar"} onPress={handleSave} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
  }
});
