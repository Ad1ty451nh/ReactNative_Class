import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AlertDemo() {
  function showAlert() {
    Alert.alert("Alert Title", "My Alert Msg", [
      { text: "OK", onPress: () => console.log("OK Pressed") },
    ]);
  }
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is an Alert Demo</Text>
      <TouchableOpacity activeOpacity={0.3} onPress={() => showAlert()}>
        <Text>Touch me</Text>
      </TouchableOpacity>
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
