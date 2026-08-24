import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Task2() {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showData, setShowData] = useState(false);

  const handleSubmit = () => {
    setShowData(true);
  };

  const fullName = [firstName, middleName, lastName].filter(Boolean).join(" ");
  const signatureName = [firstName, lastName].filter(Boolean).join(" ");

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Name Form</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter First Name"
        value={firstName}
        onChangeText={setFirstName}
        autoCapitalize="words"
      />

      <TextInput
        style={styles.input}
        placeholder="Enter Middle Name"
        value={middleName}
        onChangeText={setMiddleName}
        autoCapitalize="words"
      />

      <TextInput
        style={styles.input}
        placeholder="Enter Last Name"
        value={lastName}
        onChangeText={setLastName}
        autoCapitalize="words"
      />

      <Button title="Show Name" onPress={handleSubmit} />

      {showData && (
        <View style={styles.result}>
          <Text style={styles.label}>
            Full Name: {fullName || "Enter your name"}
          </Text>
          <Text style={styles.label}>
            Signature Name: {signatureName || "Enter your name"}
          </Text>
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
  label: {
    fontSize: 16,
    marginBottom: 6,
  },
});
