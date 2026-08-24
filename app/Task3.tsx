import { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

export default function Task3() {
  const [switchValue, setSwitchValue] = useState(false);

  const toggleSwitch = (value: boolean) => {
    setSwitchValue(value);
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: switchValue ? "#121212" : "#FFFFFF",
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: switchValue ? "#FFFFFF" : "#000000",
          },
        ]}
      >
        {switchValue ? "Dark Mode" : "Light Mode"}
      </Text>

      <Switch value={switchValue} onValueChange={toggleSwitch} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
});
