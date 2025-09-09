import { useRouter } from "expo-router";
import { useState } from "react";
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Button } from 'react-native-elements';
import { RFPercentage } from "react-native-responsive-fontsize";

export default function WelcomeScreen() {
  const router = useRouter();

  const [animationEnded, setAnimationEnded] = useState(false);

  const handleStart = () => {
    setAnimationEnded(true); 
  };
  
  return (
    <Animatable.View
      animation={animationEnded ? 'fadeOutUpBig' : undefined}
      duration={600}
      style={{ flex: 1 }}
      onAnimationEnd={() => {
        if (animationEnded) router.push('/login');
      }}
    >
      <ImageBackground
        source={require('@/assets/images/ScreenFirst.png')}
        style={styles.background}
      >
        <View style={styles.overlay}>
          <View style={styles.containerTitle}>
            <Text style={styles.title}>Reyplast</Text>
            <Text style={styles.title}>Ventas</Text>
            <Text style={styles.subTitle}>Aplicativo para ventas comerciales</Text>
          </View>
          <Button
            title="INICIAR"
            buttonStyle={styles.button}
            titleStyle={styles.buttonText}
            onPress={handleStart}
          />
        </View>
      </ImageBackground>
    </Animatable.View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    padding: 35,
  },
  title: {
    color: '#fff',
    fontSize: RFPercentage(7),
    fontWeight: 'bold',
    lineHeight: RFPercentage(7.5),
    letterSpacing: RFPercentage(0.3)
  },
  subTitle: {
    color: "#fff",
    fontSize: RFPercentage(2),
    letterSpacing: RFPercentage(0.1)
  },
  containerTitle: {
    marginBottom: RFPercentage(6)
  },
  button: {
    backgroundColor: '#e9e9e9ff',
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 5,
  },
  buttonText: {
    color: '#000000ff', 
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: RFPercentage(0.1)

  }
});