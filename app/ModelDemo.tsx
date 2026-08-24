import { Button, Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function ModelDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Model and Pressed Demo</Text>
      <Pressable
        onPress={() => {
          console.log("Pressed!");
        }}
        style={{ backgroundColor: "white", padding: 10, borderRadius: 5 }}>
        <Text>Press me</Text>
      </Pressable>

      <Modal
        animationType="slide"
        transparent={false}
        visible={true}
        onRequestClose={() => {
          console.log("Modal has been closed.");
        }}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalText}>This is a simple modal!</Text>
          <Button
            title="Close Modal"
            onPress={() => {
              console.log("Close button pressed!");
            }}
          />
        </View>
      </Modal>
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
  modalContainer: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    margin: 20,
  },
  modalText: {
    fontSize: 18,
    textAlign: "center",
  },
});
