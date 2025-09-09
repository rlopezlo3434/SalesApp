import { StyleSheet, Text, View } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';

interface infoProps {
    cantidad: string;
    info: string;
}

export default function InfotText({ cantidad, info }: infoProps) {
    return (
        <View style={styles.card}>
            <Text style={styles.cantidad}>{cantidad}</Text>
            <Text style={styles.info}>{info}</Text>

        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: RFPercentage(8),
        alignItems: 'center',          // Centra horizontalmente
        justifyContent: 'center',      // Centra verticalmente

    },
    cantidad: {
        textAlign: 'center',
        fontSize: RFPercentage(2.2),
        color: '#525F7F',
        fontWeight: 'bold',
    },
    info: {
        textAlign: 'center',
        color: '#525F7F',
        lineHeight: RFPercentage(1.5),
        marginBottom: RFPercentage(0.5)
    },
});
