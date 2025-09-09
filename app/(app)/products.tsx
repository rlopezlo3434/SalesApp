import ColorOptionCard from '@/components/ColorOptionCard';
import ProductCard from '@/components/ProductCard';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Animated, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Icon } from 'react-native-elements';
import { RFPercentage } from 'react-native-responsive-fontsize';

const productos = [
  {
    id: "1",
    nombre: "Caja rectangular con brocher #30",
    codigo: "CJX050000",
    stock: 4200,
    precio: 30.20,
    imagen: "https://via.placeholder.com/150x100.png?text=Caja+30",
  },
  {
    id: "2",
    nombre: "Caja rectangular con brocher #60",
    codigo: "CJX058000",
    stock: 1200,
    precio: 30.20,
    imagen: "https://via.placeholder.com/150x100.png?text=Caja+60",
  },
  {
    id: "3",
    nombre: "Silla Top modelo lazos",
    codigo: "SLX015000",
    stock: 24100,
    precio: 30.20,
    imagen: "https://via.placeholder.com/150x100.png?text=Silla",
  }, {
    id: "1",
    nombre: "Caja rectangular con brocher #30",
    codigo: "CJX050000",
    stock: 4200,
    precio: 30.20,
    imagen: "https://via.placeholder.com/150x100.png?text=Caja+30",
  },
  {
    id: "2",
    nombre: "Caja rectangular con brocher #60",
    codigo: "CJX058000",
    stock: 1200,
    precio: 30.20,
    imagen: "https://via.placeholder.com/150x100.png?text=Caja+60",
  },
  {
    id: "3",
    nombre: "Silla Top modelo lazos",
    codigo: "SLX015000",
    stock: 24100,
    precio: 30.20,
    imagen: "https://via.placeholder.com/150x100.png?text=Silla",
  },
];

export default function ProductScreen() {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [clientInfo, setClientInfo] = useState<any | null>(null);
  const [cantidad1, setCantidad1] = useState(12);
  const [cantidad2, setCantidad2] = useState(0);
  const [colores, setColores] = useState([
    {
      id: "1",
      titulo: "SURTIDO 1",
      descripcion: "3 ROJO MULTICOLOR, 3 AZUL MULTICOLOR",
      stock: 5112,
      cantidad: 0,
    },
    {
      id: "2",
      titulo: "SURTIDO 2",
      descripcion: "6 ROJO MULTICOLOR",
      stock: 8200,
      cantidad: 0,
    },
    {
      id: "3",
      titulo: "SURTIDO 3",
      descripcion: "6 AZUL MULTICOLOR",
      stock: 4100,
      cantidad: 0,
    },
  ]);

  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const slideAnim = useRef(new Animated.Value(-RFPercentage(32))).current;

  const navigation = useNavigation();

  const openSidebar = (item: any) => {
    setSelectedProduct(item);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: -RFPercentage(35),
      duration: 300,
      useNativeDriver: true,
    }).start();

    setSelectedProduct(null)
  };


  const total = colores.reduce(
    (acc, item) => acc + item.cantidad * (selectedProduct?.precio ?? 0),
    0
  );

  const agregarBtn = async () => {
    const coloresSeleccionados = colores.filter(item => item.cantidad > 0);

    if (coloresSeleccionados.length === 0) {
      console.log("No se seleccionaron colores");
      return;
    }

    try {
      // Guardamos en storage (stringify porque AsyncStorage solo guarda strings)
      await AsyncStorage.setItem(
        "coloresSeleccionados",
        JSON.stringify(coloresSeleccionados)
      );

      console.log("Colores guardados ✅", coloresSeleccionados);
    } catch (error) {
      console.error("Error guardando en storage", error);
    }
  }

  const handleChangeCantidad = (id: string, nuevaCantidad: number) => {
    setColores((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item
      )
    );
  };

  useEffect(() => {
    AsyncStorage.getItem('user')
      .then(userString => {
        if (userString) {
          const user = JSON.parse(userString);
          console.log(user)

          setUser(user);
        }
      })
      .catch(() => {
        setUser(null);
      });

    const loadData = async () => {
      try {

        const clientString = await AsyncStorage.getItem("ClienteInfo");
        if (clientString) {
          const client = JSON.parse(clientString);
          setClientInfo(client);
        }
      } catch (error) {
        setClientInfo(null);
        console.log("Error cargando datos:", error);
      }
    }

    loadData();

  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Productos',
      headerTitleStyle: {
        fontWeight: 'bold',
        fontSize: RFPercentage(2),
        alignItems: 'center',
        color: '#525F7F',
      },
      headerRight: () => (
        <View style={{ flexDirection: 'row', gap: 20, marginRight: 20, alignItems: 'center' }}>
          <TouchableOpacity onPress={() => alert('Notificaciones')}>
            <Ionicons name="notifications" size={24} color="#172B4D" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => alert('Buscar')}>
            <Ionicons name="cart" size={28} color="#172B4D" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.containersub1}>
        <View style={styles.inputContainer}>
          <Text style={[styles.input,]}>
            Seleccionar Producto
          </Text>
          <Icon name="search" type="material" color="#999" />
        </View>
        <View style={styles.ContainerAdicional}>
          <View>
            <Text style={styles.TextCliente}>{clientInfo == null ? 'Seleccionar cliente' : clientInfo?.Cliente?.clienteNombre}</Text>
            <Text style={styles.RucCliente}>{clientInfo == null ? 'Seleccionar cliente' : clientInfo?.Cliente?.clienteRuc}</Text>
          </View>
          <View style={styles.containerSetting}>
            <Icon name='settings' type='material' color="#ffffffff" />
          </View>
        </View>
      </View>
      <View style={styles.containerProductos}>
        <FlatList
          data={productos}
          numColumns={2}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (

            <ProductCard
              nombre={item.nombre}
              codigo={item.codigo}
              stock={item.stock}
              imagen={item.imagen}
              precio={item.precio}
              onPress={() => openSidebar(item)}
            />
          )}
          columnWrapperStyle={styles.row}
        />


      </View>
      {selectedProduct && (
        <View style={styles.overlay}>
          <Animated.View
            style={[
              styles.sidebar,
              { transform: [{ translateX: slideAnim }] },
            ]}
          >

            <View style={styles.sidebarContent}>
              <View style={{
                padding: RFPercentage(1.5)
              }}>
                <View style={{
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}>
                  <Icon
                    style={{ fontWeight: 'bold' }}
                    name="close"
                    type="material"
                    color="#000"
                    onPress={closeSidebar}
                  />
                </View>
                <Text style={styles.sidebarTitle}>{selectedProduct.codigo}</Text>
                <Text style={styles.textProductName}>{selectedProduct.nombre}</Text>
                <Text style={styles.textProductPrecio}>
                  Costo por unidad:{" "}
                  <Text style={{ fontWeight: "bold" }}>
                    S/. {selectedProduct.precio}
                  </Text>
                </Text>
                <Text style={{ color: '#8898AA', fontSize: RFPercentage(1.8), marginVertical: RFPercentage(1) }}>COLORES DISPONIBLES</Text>
              </View>
              <View style={{ flex: 1, justifyContent: "center", marginHorizontal: RFPercentage(1) }}>
                <FlatList
                  data={colores}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => (
                    <ColorOptionCard
                      titulo={item.titulo}
                      descripcion={item.descripcion}
                      stock={item.stock}
                      cantidad={item.cantidad}
                      onChangeCantidad={(val) => handleChangeCantidad(item.id, val)}
                    />
                  )}
                />
              </View>
              <View style={{ padding: RFPercentage(1.5) }}>
                <Text style={{ color: '#8898AA', fontSize: RFPercentage(1.8) }}>MONTO TOTAL EN ESTA COMPRA</Text>
                <Text style={{ color: '#0054BC', fontSize: RFPercentage(3), fontWeight: 'bold' }}>S/. {total}</Text>
                <TouchableOpacity style={styles.closeBtn} onPress={closeSidebar}>
                  <Text style={{ color: "#fff", fontSize: RFPercentage(2), fontWeight: 'bold' }}>Agregar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    zIndex: 999,
  },
  sidebar: {
    position: "absolute",
    top: 0,
    left: 0,
    width: RFPercentage(40),
    height: "100%",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: RFPercentage(0.3), height: 0 },
    shadowRadius: RFPercentage(0.7),
    elevation: 5,
  },
  sidebarContent: {
    flex: 1,
    // padding: RFPercentage(1.8),
  },
  sidebarTitle: {
    fontSize: RFPercentage(2.5),
    fontWeight: 600,
    // marginBottom: RFPercentage(2),
  },
  textProductName: {
    color: '#32325D',
    fontSize: RFPercentage(2.1),
  },
  textProductPrecio: {
    color: '#0054BC',
    fontSize: RFPercentage(1.7)
  },
  closeBtn: {
    marginTop: RFPercentage(2),
    backgroundColor: "#0054BC",
    padding: RFPercentage(1.5),
    borderRadius: RFPercentage(1),
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: RFPercentage(0.3) },
    shadowRadius: RFPercentage(0.8),
    elevation: 3
  },
  row: {
    justifyContent: "space-between",
  },
  containerProductos: {
    flex: 1,
    padding: RFPercentage(1.5),
    backgroundColor: '#F8F9FE',
    height: '100%'
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFF'
  },
  containersub1: {
    padding: RFPercentage(1.5),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: RFPercentage(1),
    paddingVertical: RFPercentage(1.2),
    marginBottom: 12,
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderColor: '#ccc',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    paddingVertical: 0,
  },
  TextCliente: {
    textAlign: 'left',
    color: '#8898AA',
    fontSize: RFPercentage(1.7)
  },
  RucCliente: {
    fontSize: RFPercentage(1.7),
    textAlign: 'left',
    color: '#000000',
    fontWeight: 'bold'
  },
  containerSetting: {
    backgroundColor: '#0054BC',
    borderRadius: RFPercentage(1),
    padding: RFPercentage(1),
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 3 },
    shadowOpacity: 0.1,
  },
  ContainerAdicional: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});