import { useState } from "react";
import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Task6() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const validateLogin = () => {
    if (!email.includes("@gmail.com")) {
      alert("Invalid Email");
      return;
    }

    alert("Login Successful");
  };

  const validateSignup = () => {
    if (name.trim() === "") {
      alert("Enter Name");
      return;
    }

    if (!signupEmail.includes("@gmail.com")) {
      alert("Invalid Email");
      return;
    }

    alert("Sign Up Successful");
    setModalVisible(false);

    setName("");
    setSignupEmail("");
    setSignupPassword("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Login</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={validateLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.signupButton]}
        onPress={() => setModalVisible(true)}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="fade" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.heading}>Sign Up</Text>

            <TextInput
              placeholder="Name"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />

            <TextInput
              placeholder="Email"
              style={styles.input}
              value={signupEmail}
              onChangeText={setSignupEmail}
            />

            <TextInput
              placeholder="Password"
              secureTextEntry
              style={styles.input}
              value={signupPassword}
              onChangeText={setSignupPassword}
            />

            <TouchableOpacity style={styles.button} onPress={validateSignup}>
              <Text style={styles.buttonText}>Create Account</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.closeButton]}
              onPress={() => setModalVisible(false)}>
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#cf2222",
    borderRadius: 10,
    justifyContent: "center",
    alignSelf: "center",
    width: "60%",
    padding: 12,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#27e42d",
    padding: 14,
    justifyContent: "center",
    alignSelf: "center",
    width: "40%",
    borderRadius: 10,
    marginTop: 10,
  },

  signupButton: {
    backgroundColor: "#1b16a7",
    justifyContent: "center",
    alignSelf: "center",
    width: "40%",
  },

  closeButton: {
    backgroundColor: "#ebd724",
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 20,
  },

  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
  },
});
