// app/CustomDrawerContent.tsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import { DeviceEventEmitter, StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native-animatable';
import { RFPercentage } from 'react-native-responsive-fontsize';

export default function CustomDrawerContent(props: any) {
    const [permissions, setPermissions] = useState<string[]>([]);
    const [clientInfo, setClientInfo] = useState< any | null>(null);
  

    
  useEffect(() => {
    const loadData = async () => {
      try {
        // 🔹 Cargar usuario
        const userString = await AsyncStorage.getItem("user");
        if (userString) {
          const user = JSON.parse(userString);
          if (user.permisosApp && Array.isArray(user.permisosApp)) {
            setPermissions(user.permisosApp);
          }
        }

        // 🔹 Cargar cliente
        const clientString = await AsyncStorage.getItem("ClienteInfo");
        if (clientString) {
          const client = JSON.parse(clientString);
          setClientInfo(client);
        }
      } catch (error) {
        setPermissions([]);
        setClientInfo(null);
        console.log("Error cargando datos:", error);
      }
    };

    loadData();

    // 🔹 Listener cuando se actualice el cliente en cualquier pantalla
    const subscription = DeviceEventEmitter.addListener("clientUpdated", (client) => {
      setClientInfo(client);
    });

    // 🔹 Listener para cuando el drawer gana foco
    const unsubscribe = props.navigation.addListener("focus", loadData);

    return () => {
      subscription.remove();
      unsubscribe();
    };
  }, [props.navigation]);

    const hasPermission = (routeName: string) => permissions.includes(`/${routeName}`);

    return (
        <View style={{ flex: 1 }}>
            <DrawerContentScrollView {...props} contentContainerStyle={{ flexGrow: 1 }}>
                {/* Logo */}
                <View style={styles.logoContainer}>
                    <Image
                        source={require('@/assets/images/LogoRey.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>

                {hasPermission('home') && (
                    <DrawerItem
                        label="Inicio"
                        onPress={() => props.navigation.navigate('home')}
                        icon={({ color, size }) => <Ionicons name="home" size={size} color={color} />}
                        focused={props.state.routes[props.state.index].name === 'home'}
                        activeTintColor="#0054BC"
                        inactiveTintColor="#777"
                    />
                )}
                {hasPermission('products') && (
                    <DrawerItem
                        label="Productos"
                        onPress={() => props.navigation.navigate('products')}
                        icon={({ color, size }) => <Ionicons name="cube" size={size} color={color} />}
                        focused={props.state.routes[props.state.index].name === 'products'}
                        activeTintColor="#0054BC"
                        inactiveTintColor="#777"
                    />
                )}
                {hasPermission('shop') && (
                    <DrawerItem
                        label="Carrito"
                        onPress={() => props.navigation.navigate('shop')}
                        icon={({ color, size }) => <Ionicons name="cart" size={size} color={color} />}
                        focused={props.state.routes[props.state.index].name === 'shop'}
                        activeTintColor="#0054BC"
                        inactiveTintColor="#777"
                    />
                )}
                {hasPermission('alerts') && (
                    <DrawerItem
                        label="Alertas"
                        onPress={() => props.navigation.navigate('alerts')}
                        icon={({ color, size }) => (
                            <Ionicons name="notifications" size={size} color={color} />
                        )}
                        focused={props.state.index === 3}
                        activeTintColor="#0054BC"
                        inactiveTintColor="#777"
                    />
                )}

            </DrawerContentScrollView>

            <View style={styles.footer}>
                <View style={styles.containerFooterAdicional}>
                    <Text style={styles.TextCliente}>{clientInfo?.Cliente?.clienteNombre || 'Seleccionar Cliente'}</Text>
                    <Text style={styles.RucCliente}>{clientInfo?.Cliente?.clienteRuc || 'Seleccionar Cliente'} </Text>
                </View>
                <DrawerItem
                    label="Modificar Cliente"
                    icon={({ color, size }) => (
                        <Ionicons name="settings" size={size} color={color} />
                    )}
                    onPress={() => props.navigation.navigate('client')}
                    activeTintColor="#0054BC"
                    inactiveTintColor="#777"
                />
                <DrawerItem
                    label="Cerrar sesión"
                    icon={({ color, size }) => (
                        <Ionicons name="log-out-outline" size={size} color={color} />
                    )}
                    onPress={() => alert('Cerrar sesión')}
                />
                <Text style={styles.footerText}>Versión 1.0.0</Text>
                <Text style={styles.footerText}>© 2025 Reyplast</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    logoContainer: {
        padding: 10,
    },
    logo: {
        width: RFPercentage(8),
        height: RFPercentage(8),
    },
    footer: {
        marginHorizontal: RFPercentage(2),
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: '#ccc',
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
    footerText: {
        textAlign: 'center',
        fontSize: RFPercentage(1.5),
        color: '#777',
    },
    containerFooterAdicional: {
        paddingHorizontal: RFPercentage(1),
        paddingVertical: RFPercentage(1)
    }
});
