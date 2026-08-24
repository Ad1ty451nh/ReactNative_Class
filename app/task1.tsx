import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function task1() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [showData, setShowData] = useState(false);

  const submitForm = () => {
    setShowData(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Registration Form</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter Phone Number"
        value={phone}
        onChangeText={setPhone}
      />

      <Button title="Submit" onPress={submitForm} />

      {showData && (
        <View style={styles.result}>
          <Text>Name: {name}</Text>
          <Text>Email: {email}</Text>
          <Text>Phone: {phone}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 50,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  result: {
    marginTop: 20,
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
  },
});
