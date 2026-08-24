import Slider from "@react-native-community/slider";
import { useState } from "react";

import { StyleSheet, Text, View } from "react-native";

export default function SliderDemo() {
  const [value, setValue] = useState(50);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Slider Demo</Text>
      <Slider
        minimumValue={0}
        maximumValue={100}
        step={1}
        value={50}
        style={{ width: 500, height: 40 }}
        onValueChange={(value) => setValue(value)}
      />
      <Text style={styles.valueText}>Value: {value}</Text>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eab53b",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  valueText: {
    fontSize: 20,
    marginTop: 20,
  },
});
