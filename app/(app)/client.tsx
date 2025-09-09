import { getClientesByPersonal, getListConficionesPago, getTiendasByCliente } from '@/Services/clienteService';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Animated, DeviceEventEmitter, Easing, FlatList, Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Animatable from "react-native-animatable";
import { Button, Icon } from 'react-native-elements';
import { RFPercentage } from 'react-native-responsive-fontsize';

export default function ClienteScreen() {
    const [user, setUser] = useState<any>(null);
    const [token, setToken] = useState<string | null>(null);

    const [modalVisible, setModalVisible] = useState(false);
    const [modalVisible2, setModalVisible2] = useState(false);
    const [modalVisible3, setModalVisible3] = useState(false);
    const [selected, setSelected] = useState(false);
    const [disabled, setDisabled] = useState(false);


    const [clienteSeleccionado, setClienteSeleccionado] = useState<any | null>(null);
    const [tiendaSeleccionado, setTiendaSeleccionada] = useState<any | null>(null);
    const [condicionPagoSeleccionado, setCondicionPagoSeleccionado] = useState<any | null>(null);


    const [dataApi, setDataApi] = useState(null);
    const [dataApi2, setDataApi2] = useState(null);
    const [dataApi3, setDataApi3] = useState(null);

    const navigation = useNavigation();

    const handlePress = () => {

        const emp = {
            Cliente: clienteSeleccionado,
            Tienda: tiendaSeleccionado,
            Condicion: condicionPagoSeleccionado
        };

        console.log(emp)
        AsyncStorage.setItem("ClienteInfo", JSON.stringify(emp));

        DeviceEventEmitter.emit("clientUpdated", emp);

        setSelected(true);
        setDisabled(true);
        setTimeout(() => setSelected(false), 1500);
    };

    const scaleAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const loadData = async () => {
            try {
                // 🔹 Cargar user
                const userString = await AsyncStorage.getItem("user");
                if (userString) {
                    const user = JSON.parse(userString);
                    setUser(user);
                }

                // 🔹 Cargar token
                const tokenValue = await AsyncStorage.getItem("userToken");
                if (tokenValue) {
                    setToken(tokenValue);
                }

                // 🔹 Cargar cliente guardado
                const clientString = await AsyncStorage.getItem("ClienteInfo");
                if (clientString) {
                    const clientInfo = JSON.parse(clientString);
                    console.log("ClienteInfo encontrado:", clientInfo);

                    if (clientInfo.Cliente) setClienteSeleccionado(clientInfo.Cliente);
                    if (clientInfo.Tienda) setTiendaSeleccionada(clientInfo.Tienda);
                    if (clientInfo.Condicion) setCondicionPagoSeleccionado(clientInfo.Condicion);

                    setDisabled(true);

                }
            } catch (error) {
                console.log("Error cargando datos:", error);
                setUser(null);
                setToken(null);
            }
        };

        loadData();
    }, []);

    useEffect(() => {
        if (user && token) {
            getClientesByPersonal(user.id, token)
                .then(data => setDataApi(data))
                .catch(() => setDataApi(null));

            getListConficionesPago(token)
                .then(data => setDataApi3(data))
                .catch(() => setDataApi3(null))
        }
    }, [user, token]);

    useLayoutEffect(() => {
        navigation.setOptions({
            title: 'Cliente',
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

    const seleccionarCliente = (item: any) => {
        setClienteSeleccionado(item);
        if (item && token) {
            getTiendasByCliente(item.idCliente, token)
                .then(data => setDataApi2(data))
                .catch(() => setDataApi2(null));
        }
        setDisabled(false)
        cerrarModal(setModalVisible)
    };

    const seleccionarTienda = (item: any) => {
        setTiendaSeleccionada(item)
        cerrarModal(setModalVisible2)
    }

    const seleccionarCondicionPago = (item: any) => {
        setCondicionPagoSeleccionado(item)
        cerrarModal(setModalVisible3)
    }

    const abrirModal = () => {
        setModalVisible(true);
        scaleAnim.setValue(0);
        Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 400,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start();
    };

    const abrirModal2 = () => {
        setModalVisible2(true);
        scaleAnim.setValue(0);
        Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 400,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start();
    };
    const abrirModal3 = () => {
        setModalVisible3(true);
        scaleAnim.setValue(0);
        Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 400,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start();
    };

    const cerrarModal = (setVisible: (value: boolean) => void) => {
        Animated.timing(scaleAnim, {
            toValue: 0,
            duration: 200,
            easing: Easing.in(Easing.ease),
            useNativeDriver: true,
        }).start(() => {
            setVisible(false);
        });
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={abrirModal}
                activeOpacity={1}
            >
                <View style={styles.inputContainer}>
                    <Text style={[styles.input, clienteSeleccionado ? { color: '#000' } : { color: '#999' }]}>
                        {clienteSeleccionado == null ? 'Seleccionar cliente' : clienteSeleccionado?.clienteNombre}
                    </Text>
                    <Icon name="search" type="material" color="#999" />
                </View>
            </TouchableOpacity>
            <Text style={styles.textSecundario}>*Se muestran los clientes asignados al ejecutivo comercial</Text>
            <View style={styles.separator} />
            <View style={styles.containerFooterAdicional}>
                <Text style={styles.TextCliente}>{clienteSeleccionado == null ? 'Seleccionar cliente' : clienteSeleccionado?.clienteNombre}</Text>
                <Text style={styles.RucCliente}>{clienteSeleccionado == null ? 'Seleccionar cliente' : clienteSeleccionado?.clienteRuc}</Text>
            </View>

            <TouchableOpacity
                onPress={abrirModal2}
                activeOpacity={1}
                disabled={disabled}
                style={[
                    styles.containerInputs,
                ]}
            >
                <View style={[
                    styles.containerInputs,

                ]}>
                    <Text style={[styles.input2, tiendaSeleccionado ? { color: '#000' } : { color: '#999' }, disabled && { backgroundColor: '#e7e5e5ff' }]}>
                        {tiendaSeleccionado?.tiendaDireccion || 'Seleccionar Tienda'}
                    </Text>
                    <Text style={styles.textAdicional}>{tiendaSeleccionado?.tiendaDireccion || 'Escoge primero un cliente'}</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity
                onPress={abrirModal3}
                activeOpacity={1}
                disabled={disabled}
            >
                <View style={styles.containerInputs}>
                    <Text style={[styles.input2, condicionPagoSeleccionado ? { color: '#000' } : { color: '#999' }, disabled && { backgroundColor: '#e7e5e5ff' }]}>
                        {condicionPagoSeleccionado?.tipo || 'Seleccionar condición de pago'}
                    </Text>
                    <Text style={styles.textAdicional}>{condicionPagoSeleccionado?.tipo || 'Escoge primero un cliente'}</Text>
                </View>
            </TouchableOpacity>
            <Button
                title="Seleccionar"
                buttonStyle={styles.button}
                titleStyle={styles.buttonText}
                onPress={handlePress}
            />

            {selected && (
                <Animatable.View
                    animation="bounceIn"
                    duration={800}
                    style={styles.fullScreenOverlay}
                >
                    <Ionicons name="checkmark-circle" size={RFPercentage(25)} color="green" />
                    <Text style={styles.seleccionadoText}>Seleccionado</Text>
                </Animatable.View>
            )}

            <Modal
                visible={modalVisible} transparent animationType="none" onRequestClose={() => cerrarModal(setModalVisible)}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>Selecciona un cliente</Text>
                        <View style={styles.listContainer}>
                            <FlatList
                                data={dataApi}
                                keyExtractor={(item) => item.idCliente}
                                renderItem={({ item }) => (
                                    <Pressable
                                        style={styles.itemCliente}
                                        onPress={() => seleccionarCliente(item)}
                                    >
                                        <Text style={styles.itemText}>{item.clienteNombre}</Text>
                                    </Pressable>
                                )}
                            />
                        </View>
                        <Button
                            title="Cerrar"
                            onPress={() => setModalVisible(false)}
                            buttonStyle={{ marginTop: 10 }}
                        />
                    </View>
                </View>
            </Modal>

            <Modal
                visible={modalVisible2} transparent animationType="none" onRequestClose={() => cerrarModal(setModalVisible2)}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>Selecciona una Tienda</Text>
                        <View style={styles.listContainer}>
                            <FlatList
                                data={dataApi2}
                                keyExtractor={(item) => item.idTienda}
                                renderItem={({ item }) => (
                                    <Pressable
                                        style={styles.itemCliente}
                                        onPress={() => seleccionarTienda(item)}
                                    >
                                        <Text style={styles.itemText}>{item.tiendaDireccion}</Text>
                                    </Pressable>
                                )}
                            />
                        </View>
                        <Button
                            title="Cerrar"
                            onPress={() => setModalVisible2(false)}
                            buttonStyle={{ marginTop: 10 }}
                        />
                    </View>
                </View>
            </Modal>

            <Modal
                visible={modalVisible3} transparent animationType="none" onRequestClose={() => cerrarModal(setModalVisible3)}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>Selecciona una Condición de Pago</Text>
                        <View style={styles.listContainer}>
                            <FlatList
                                data={dataApi3}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (
                                    <Pressable
                                        style={styles.itemCliente}
                                        onPress={() => seleccionarCondicionPago(item)}
                                    >
                                        <Text style={styles.itemText}>{item.tipo}</Text>
                                    </Pressable>
                                )}
                            />
                        </View>
                        <Button
                            title="Cerrar"
                            onPress={() => setModalVisible3(false)}
                            buttonStyle={{ marginTop: 10 }}
                        />
                    </View>
                </View>
            </Modal>
        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: RFPercentage(1.5),
        backgroundColor: '#FFFF'
    },
    checkContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        padding: 20,
    },
    fullScreenOverlay: {
        position: "absolute",   // ocupa toda la pantalla
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: 'rgba(0, 0, 0, 0.1)',

        zIndex: 999, // asegurarse que quede arriba de todo
    },
    containerInputs: {
        marginVertical: RFPercentage(1.5),
        gap: RFPercentage(0.5)
    },
    containerFooterAdicional: {
    },
    TextCliente: {
        textAlign: 'left',
        color: '#8898AA',
        fontSize: RFPercentage(1.8)
    },
    RucCliente: {
        fontSize: RFPercentage(1.9),
        textAlign: 'left',
        color: '#000000',
        fontWeight: 'bold'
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
    input2: {
        backgroundColor: '#FFFFFF',
        borderRadius: 6,
        borderWidth: 1,
        paddingHorizontal: RFPercentage(1),
        paddingVertical: RFPercentage(1.2),
        borderColor: '#ccc',
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    textSecundario: {
        color: '#8898AA',
        fontSize: RFPercentage(1.5)
    },
    textAdicional: {
        color: '#8898AA',
        fontSize: RFPercentage(1.4)
    },
    separator: {
        borderBottomColor: '#E9ECEF',
        borderBottomWidth: 1,
        width: '100%',
        marginVertical: RFPercentage(1.5)
    },
    button: {
        backgroundColor: '#0054BC',
        paddingHorizontal: 40,
        paddingVertical: 12,
        borderRadius: 5,
    },
    buttonText: {
        color: '#ffffffff',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: RFPercentage(0.1)

    },
    seleccionadoText: {
        color: '#ffffffff',
        fontWeight: 'bold',
        fontSize: RFPercentage(3),
        // letterSpacing: 

    },
    modalBackground: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContainer: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        maxHeight: '70%',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    itemCliente: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    itemText: {
        fontSize: 16,
    },
    listContainer: {
        maxHeight: RFPercentage(20), // Por ejemplo 300 píxeles máximo para la lista
    },
})
