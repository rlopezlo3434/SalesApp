import ClienteCard from '@/components/cardCliente';
import InfotText from '@/components/infoText';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useLayoutEffect, useState } from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'react-native-animatable';
import { RFPercentage } from "react-native-responsive-fontsize";

export default function HomeScreen() {
    const [user, setUser] = useState<any>(null);

    const navigation = useNavigation();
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
    }, []);

    useLayoutEffect(() => {
        navigation.setOptions({
            title: 'Inicio',
            headerTitleStyle: {
                fontWeight: 'bold',      // 👈 Negrita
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
        <View style={styles.cropContainer}>
            <ImageBackground
                source={require('@/assets/images/BG.svg')}
                style={styles.background}
                resizeMode="cover"
            >
                <View style={styles.overlay}>
                    <View style={styles.iconCircle}>
                        <Image
                            source={require('@/assets/images/IMG.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>
                    <View style={styles.card}>
                        <View style={styles.textAdicional}>
                            <Text style={styles.Title} >S/. 151,000</Text>
                            <Text style={styles.Title2}>Monto total</Text>
                        </View>
                        <View style={styles.containerVendedor}>
                            <Text style={styles.nombreVendedor}>{user?.nombre}</Text>
                            <Text style={styles.cargoVendedor}>{user?.rol.toUpperCase()}</Text>
                        </View>
                        <View style={styles.separator} />
                        <View style={styles.containerInfo}>
                            <InfotText cantidad='19' info='Pedidos activos' />
                            <InfotText cantidad='11' info='Pedidos aprobados' />
                            <InfotText cantidad='8' info='Pedidos pendientes' />
                            <InfotText cantidad='0' info='Pedidos rechazados' />
                        </View>
                        <View style={styles.separator} />
                        <View style={styles.containerHeaderTable}>
                            <View style={styles.leftSection}>
                                <Text style={{ color: '#B7B7B7' }}>Cliente</Text>
                            </View>
                            <View style={styles.centerSection}>
                                <Text style={{ color: '#B7B7B7' }}>Items</Text>
                            </View>
                            <View style={styles.rightSection}>
                                <Text style={{ color: '#B7B7B7' }}>Monto</Text>
                            </View>
                        </View>
                        <View style={styles.containerInputs}>

                            <ClienteCard ruc="12050401" nombre="Garate Romero Luis" items={23} monto={12200.0} />
                            <ClienteCard ruc="12050401" nombre="YSHICAWA S.A.C" items={14} monto={9200.0} />
                            <ClienteCard ruc="12050401" nombre="TERRA PLASTIC S.A." items={17} monto={7200.0} />
                            <ClienteCard ruc="12050401" nombre="Garate Romero Luis" items={11} monto={6200.0} />
                        </View>

                    </View>

                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    containerHeaderTable: {
        width: '100%',
        flexDirection: 'row',
        paddingVertical: RFPercentage(1),
        paddingHorizontal: 10,
    },
    containerVendedor: {
        marginBottom: RFPercentage(2)
    },
    nombreVendedor: {
        textAlign: 'center',
        fontSize: RFPercentage(4),
        fontWeight: 'bold'
    },
    cargoVendedor: {
        textAlign: 'center',
        fontSize: RFPercentage(1.3),
        color: '#32325D'
    },
    leftSection: {
        flex: 3,
        flexDirection: 'row',
        paddingLeft: RFPercentage(2),
        alignItems: 'center',
    },
    centerSection: {
        flex: 2,
        alignItems: 'center',
    },
    rightSection: {
        flex: 1.4,
        alignItems: 'center',
    },
    cropContainer: {
        height: '100%',
        backgroundColor: '#F7F5F8',
    },
    background: {
        flex: 1,
        width: RFPercentage(49),
        height: '90%',
        top: RFPercentage(-4.1)
    },
    overlay: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        width: RFPercentage(46.5),
        paddingTop: RFPercentage(15),
    },
    logoContainer: {
        position: 'absolute',
        top: RFPercentage(5),
        // alignItems: 'center',
        width: '100%',
    },
    logo: {
        // width: RFPercentage(20),
        // height: RFPercentage(10),
    },
    containerInfo: {
        flexDirection: 'row',
        gap: 10,
        paddingVertical: RFPercentage(0.2)
    },
    iconCircle: {
        position: 'absolute',
        top: RFPercentage(15),
        zIndex: 10,
        width: RFPercentage(13),
        height: RFPercentage(13),
        borderRadius: RFPercentage(6.5),
        justifyContent: 'center',
        alignItems: 'center',
        // elevation: 6,
        // shadowRadius: 10,
        // shadowColor: '#000',
        // shadowOffset: { width: 0, height: 1 },
        // shadowOpacity: 0.2,
    },
    textAdicional: {
        marginTop: RFPercentage(9),
    },
    card: {
        width: '100%',
        height: RFPercentage(70),
        backgroundColor: '#FFFBFB',
        borderRadius: 5,
        padding: 15,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: RFPercentage(4),
        alignItems: 'center',
    },
    Title: {
        fontSize: RFPercentage(3.4),
        fontWeight: 'bold',
        color: '#525F7F',
        textAlign: 'center'
    },
    Title2: {
        fontSize: RFPercentage(1.8),
        color: '#525F7F',
        textAlign: 'center'
    },
    cardTitle: {
        fontSize: RFPercentage(3),
        fontWeight: 'bold',
        marginBottom: RFPercentage(2),
        color: '#333',
        textAlign: 'center',
    },
    containerInputs: {
        width: '100%',
        marginBottom: RFPercentage(1.5)
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: '#ccc',
        paddingHorizontal: 15,
        paddingVertical: 12,
        marginBottom: 12,
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 6,
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },

    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: '#000',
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
    separator: {
        borderBottomColor: '#E9ECEF',
        borderBottomWidth: 1,
        width: '100%',
    },


});