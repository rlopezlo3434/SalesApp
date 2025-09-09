import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { RFPercentage } from "react-native-responsive-fontsize";

interface ColorOptionCardProps {
    titulo: string;
    descripcion: string;
    stock: number;
    cantidad: number;
    onChangeCantidad?: (value: number) => void;
    stockLabel?: string;
}

export default function ColorOptionCard({
    titulo,
    descripcion,
    stock,
    cantidad,
    onChangeCantidad,
    stockLabel = "* Stock simulado",
}: ColorOptionCardProps) {
    return (
        <View style={styles.card}>
            <View style={styles.leftContent}>
                <Text style={styles.title}>{titulo}</Text>
                <Text style={styles.description}>{descripcion}</Text>
                <Text style={styles.stock}>
                    Stock:{" "}
                    <Text>
                        {stock} Unds
                    </Text>
                </Text>
                <Text style={styles.stockLabel}>{stockLabel}</Text>
            </View>
            <View style={styles.rightBox}>
                <TextInput
                    style={styles.input}
                    value={String(cantidad)}
                    keyboardType="numeric"
                    onChangeText={(text) => {
                        const num = Number(text);
                        if (!isNaN(num) && onChangeCantidad) {
                            onChangeCantidad(num);
                        }
                    }}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: RFPercentage(1),
        margin: RFPercentage(0.5),
        padding: RFPercentage(1),
        marginBottom: RFPercentage(0.5),
        alignItems: "center",
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 5,
        elevation: 3,
    },
    leftContent: {
        flex: 1,
    },
    title: {
        fontSize: RFPercentage(2),
        fontWeight: "bold",
        color: "#172B4D",
    },
    description: {
        fontSize: RFPercentage(1.3),
        fontWeight: 500,
        color: "#555",
        marginBottom: RFPercentage(0.5),
    },
    stock: {
        fontSize: RFPercentage(1.6),
        color: "#0054BC",
    },
    stockLabel: {
        fontSize: RFPercentage(1.4),
        color: "#999",
    },
    rightBox: {
        flex: 0.6,
        height: RFPercentage(7),
        borderRadius: RFPercentage(1),
        justifyContent: "center",
        alignItems: "center",
    },
    cantidad: {
        fontSize: RFPercentage(3.5),
        fontWeight: "bold",
        color: "#666",
    },
    input: {
        fontSize: RFPercentage(3.5),
        fontWeight: "bold",
        color: "#939393",
        textAlign: "center",
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: RFPercentage(1),
        backgroundColor: "#f2f2f2",
        paddingVertical: RFPercentage(1.5),
        paddingHorizontal: RFPercentage(1.5)
    },
});