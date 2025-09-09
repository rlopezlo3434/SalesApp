import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";
import { RFPercentage } from "react-native-responsive-fontsize";

interface ProductCardProps {
  nombre: string;
  codigo: string;
  stock: number;
  imagen: string;
  precio: number;
  onPress?: () => void;
}

export default function ProductCard({ nombre, codigo, stock, imagen, onPress }: ProductCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: imagen }} style={styles.image} />
      <Text style={styles.nombre}>{nombre}</Text>
      <Text style={styles.codigo}>{codigo}</Text>
      <Text style={styles.stock}>Stock: {stock} Und</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: RFPercentage(1.2), 
    padding: RFPercentage(1.5), 
    marginBottom: RFPercentage(2), 
    width: '48%',
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: RFPercentage(0.3) }, 
    shadowRadius: RFPercentage(0.8), 
    elevation: 3,
  },
  image: {
    width: "100%",
    height: RFPercentage(12), 
    resizeMode: "contain",
    marginBottom: RFPercentage(1.5),
  },
  nombre: {
    fontSize: RFPercentage(1.8), 
    color: "#333",
  },
  codigo: {
    fontSize: RFPercentage(1.8),
    fontWeight: "bold",
    color: "#172B4D",
    marginTop: RFPercentage(0.8), 
  },
  stock: {
    fontSize: RFPercentage(1.8),
    marginTop: RFPercentage(0.8),
    color: "#007bff",
    fontWeight: "bold",
  },
});