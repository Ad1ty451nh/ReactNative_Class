import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TouchableDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.TitleText}>Touchable Demo</Text>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {}}
        style={styles.buttonText}>
        <Text style={styles.buttonText}>Press Me</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2225c9",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
    width: 70,
    height: 20,
  },
  TitleText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
