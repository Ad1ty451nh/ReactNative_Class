import { useState } from "react";
import { Button, StyleSheet, Text, View,} from "react-native";

export default function ButtonDemo() {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Button Demo</Text>
      <Button title="Press Me" onPress={() => setCount(count + 1)} />
      <Text style={styles.text}>Count: {count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
