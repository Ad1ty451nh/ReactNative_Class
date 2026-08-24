import Slider from "@react-native-community/slider";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Task5() {
  const [selectedColor, setSelectedColor] = useState<string>("cyan");
  const [opacity, setOpacity] = useState<number>(100);

  const colors: Record<string, string> = {
    red: `rgba(255,0,0,${opacity / 100})`,
    cyan: `rgba(0,255,255,${opacity / 100})`,
    green: `rgba(0,128,0,${opacity / 100})`,
    blue: `rgba(0,0,255,${opacity / 100})`,
    indigo: `rgba(75,0,130,${opacity / 100})`,
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors[selectedColor],
        },
      ]}
    >
      <Text style={styles.text}>Select any color from the following</Text>

      <Picker
        selectedValue={selectedColor}
        onValueChange={(itemValue: string) => setSelectedColor(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Red" value="red" />
        <Picker.Item label="Cyan" value="cyan" />
        <Picker.Item label="Green" value="green" />
        <Picker.Item label="Blue" value="blue" />
        <Picker.Item label="Indigo" value="indigo" />
      </Picker>

      <Slider
        minimumValue={0}
        maximumValue={100}
        step={1}
        value={opacity}
        onValueChange={(value: number) => setOpacity(value)}
        style={{ width: 300, height: 40 }}
      />

      <Text style={styles.text}>Opacity: {opacity}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 10,
  },
  picker: {
    width: 300,
  },
});
