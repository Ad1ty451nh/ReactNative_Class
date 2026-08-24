import { StyleSheet, Text, View } from "react-native";

export default function VibrationDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}> Animation Demo</Text>
      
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


// To rotate any component we need to define default value , animated timing and interpolate range using input range 0 & 1 and out put range with Degree.


