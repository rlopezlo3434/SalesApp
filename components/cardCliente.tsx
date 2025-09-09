import { StyleSheet, Text, View } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';

interface ClienteCardProps {
    ruc: string;
    nombre: string;
    items: number;
    monto: number;
}

export default function ClienteCard({ ruc, nombre, items, monto }: ClienteCardProps) {
    return (
        <View style={styles.card}>
            <View style={styles.leftSection}>
                <View style={styles.indicator} />
                <View style={styles.textContainer}>
                    <Text style={styles.ruc}>{ruc}</Text>
                    <Text style={styles.nombre}>{nombre}</Text>
                </View>
            </View>

            <View style={styles.centerSection}>
                <Text style={styles.items}>{items}</Text>
            </View>

            <View style={styles.rightSection}>
                <Text style={styles.monto}>S/. {monto.toFixed(2)}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 15,
        marginVertical: 3,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 3,
    },
    leftSection: {
        flex: 3,
        flexDirection: 'row',
        alignItems: 'center',
    },
    centerSection: {
        flex: 0.5,
        alignItems: 'center',
    },
    rightSection: {
        flex: 1.4,
        alignItems: 'flex-end',
    },
    indicator: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: 'limegreen',
        marginRight: 10,
    },
    textContainer: {
        flexDirection: 'column',
    },
    ruc: {
        color: '#007bff',
        fontWeight: 'bold',
    },
    nombre: {
        fontSize: RFPercentage(1.8),
        color: '#333',
    },
    items: {
        fontWeight: 'bold',
        fontSize: RFPercentage(2.2),
    },
    monto: {
        color: '#555',
        fontWeight: '600',
    },
});
