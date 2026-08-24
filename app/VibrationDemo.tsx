import { Pressable, StyleSheet, Text, Vibration, View } from "react-native";

export default function VibrationDemo() {
  const Duration = 1000;

  const startVibration = () => {
    Vibration.vibrate(Duration);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Vibration Demo</Text>
      <Pressable onPress={startVibration}>
        <Text>Click to start</Text>
      </Pressable>
      <Pressable>
        <Text>Click to start</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#dde119",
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
