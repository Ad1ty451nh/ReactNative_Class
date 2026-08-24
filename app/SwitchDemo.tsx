import { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

export default function SwitchDemo() {
  const [value, setValue] = useState(false);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Switch Demo</Text>
      <Switch value={false} onValueChange={() => {}} />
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
