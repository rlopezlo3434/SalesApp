import { API_URL } from '@/components/env/env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, ImageBackground, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'react-native-animatable';
import { Button, Icon } from 'react-native-elements';
import { RFPercentage } from "react-native-responsive-fontsize";

export default function LoginScreen() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!username || !password) {
            Alert.alert('Error', 'Por favor ingresa usuario y contraseña');
            return;
        }
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}Auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password, aplicacion: 4 }),
            });

            if (!response.ok) {
                throw new Error('Usuario o contraseña incorrectos');
            }

            const data = await response.json();
            console.log(data)
            const token = data.token; 

            await AsyncStorage.setItem('userToken', token);
            await AsyncStorage.setItem('user', JSON.stringify(data.result))

            router.replace('/(app)/home');
        } catch (error) {
            Alert.alert('Error',);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.cropContainer}>
            <ImageBackground
                source={require('@/assets/images/BG.svg')}
                style={styles.background}
                resizeMode="cover"
            >
                <View style={styles.overlay}>
                    <View style={styles.logoContainer}>
                        <Image
                            source={require('@/assets/images/logoReyLogin.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>
                    {/* Círculo flotante con ícono */}
                    <View style={styles.iconCircle}>
                        <Icon name="person" type="material" color="#0054BC" size={RFPercentage(8)} />
                    </View>
                    <View style={styles.card}>
                        <View style={styles.textAdicional}>
                            <Text style={styles.Title} >Ingresa con tus</Text>
                            <Text style={styles.Title}>credenciales</Text>
                        </View>
                        <View style={styles.containerInputs}>
                            <View style={styles.inputContainer}>
                                <Icon name="person" type="material" color="#999" />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Usuario"
                                    value={username}
                                    onChangeText={setUsername}
                                    placeholderTextColor="#999"
                                />
                            </View>
                            <View style={styles.inputContainer}>
                                <Icon name="key" type="material" color="#999" />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Contraseña"
                                    placeholderTextColor="#999"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />
                            </View>
                        </View>
                        <Button
                            title={loading ? 'Ingresando...' : 'Ingresar'}
                            buttonStyle={styles.button}
                            titleStyle={styles.buttonText}
                            onPress={handleLogin}
                            disabled={loading}
                        />
                        <View style={styles.separator} />
                        <Text style={styles.separatorText1}>¿Perdiste tus accesos?</Text>
                        <Text style={styles.separatorText2}>cómunicate con TI Reyplast</Text>
                    </View>

                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    cropContainer: {
        height: '100%',
        backgroundColor: '#F7F5F8',
    },
    background: {
        flex: 1,
        width: '100%',
        height: '85%',
        top: RFPercentage(-1.1)
    },
    overlay: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingTop: RFPercentage(8),
    },
    logoContainer: {
        position: 'absolute',
        top: RFPercentage(5),
        alignItems: 'center',
        width: '100%',
    },
    logo: {
        width: RFPercentage(20),
        height: RFPercentage(10),
    },
    iconCircle: {
        position: 'absolute',
        top: RFPercentage(20),
        zIndex: 10,
        backgroundColor: '#FFFFFF',
        width: RFPercentage(13),
        height: RFPercentage(13),
        borderRadius: RFPercentage(6.5),
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
        shadowRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
    },
    textAdicional: {
        marginTop: RFPercentage(7),
        marginBottom: RFPercentage(3)
    },
    card: {
        width: '100%',
        height: '60%',
        backgroundColor: '#FFFBFB',
        borderRadius: 5,
        padding: 25,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: RFPercentage(4),
        alignItems: 'center',
        justifyContent: 'center'
    },
    Title: {
        fontSize: RFPercentage(1.8),
        color: '#8898AA',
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
        marginTop: RFPercentage(8),
        borderBottomColor: '#ccc',
        borderBottomWidth: 1,
        width: '100%',
        marginBottom: 10,
    },

    separatorText1: {
        textAlign: 'center',
        color: '#777',
        fontSize: RFPercentage(1.8),
    },
    separatorText2: {
        textAlign: 'center',
        color: '#6C90EB',
        fontSize: RFPercentage(1.6),
    },
});