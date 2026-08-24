import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function PickerDemo() {
  const [value, setValue] = useState(0);

  return (
    <View style={style.container}>
      <Text style={style.Text}>Picker Demo</Text>
      <Text style={style.Text}>Value: {value}</Text>
      <Picker
        style={style.Picker}
        selectedValue={value}
        onValueChange={(value) => setValue(value)}>
        <Picker.Item style={style.PickerItem} label="Item 1" value={1} />
        <Picker.Item style={style.PickerItem} label="Item 2" value={2} />
        <Picker.Item style={style.PickerItem} label="Item 3" value={3} />
      </Picker>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  Text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    margin: 30,
  },
  Picker: {
    width: 200,
    height: 50,
    color: "blue",
  },
  PickerItem: {
    color: "white",
  },
});
