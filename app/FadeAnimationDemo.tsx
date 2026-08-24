import { useRef } from "react";
import { Animated, Button, StyleSheet, Text, View } from "react-native";

export default function FadeAnimationDemo() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const Fadeout = useRef(new Animated.Value(0)).current;

  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Fade Animation Demo</Text>

      <Animated.View
        style={[styles.container, { opacity: fadeAnim }]}></Animated.View>

      <Button title="Fade In" onPress={fadeIn} />

      <Button title="Fade Out" onPress={fadeOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1134c1",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginTop: 10,
  },
});
