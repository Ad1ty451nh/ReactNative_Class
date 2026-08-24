import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import call from "react-native-phone-call";

export default function CallDemo() {
  const [number, setNumber] = useState("");
  const handleCall = () => {
    if (number.length != 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }
    const args = { number: number, prompt: false };
    call(args).catch(console.error);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Call Demo</Text>
      <TextInput
        placeholder="Enter phone number..."
        style={styles.input}
        value={number}
        onChangeText={setNumber}
      />
      <Button
        title="Call"
        onPress={() => {
          handleCall();
        }}
      />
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
  input: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 5,
    padding: 10,
    marginVertical: 10,
    backgroundColor: "white",
  },
});
