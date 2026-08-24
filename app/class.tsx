import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function App1() {
  const [userName, setUserName] = useState("");
  return (
    <View style={styles.container}>
      <View style={styles.box} />
      <View style={styles.box} />
      <View style={styles.box}>
        <TextInput
          value={userName}
          onChangeText={(userName) => setUserName(userName)}
          placeholder={"UserName"}
          style={styles.input}
        />
        <Text style={{ color: "blue" }}>{userName}</Text>
      </View>
      <View style={styles.box} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  box: {
    width: 300,
    height: 100,
    backgroundColor: "red",
    margin: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    margin: 10,
    backgroundColor: "white",
  },
});

function App() {
  return (
    <View style={styles.container}>
      <Text style={{ backgroundColor: "white" }}>Hola Mi Hermano</Text>
    </View>
  );
}
