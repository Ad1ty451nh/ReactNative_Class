import { createBottomTabNavigator } from "expo-router/build/react-navigation/bottom-tabs";
import { StyleSheet, Text, View } from "react-native";

const homescreen = () => {
  return (
    <View>
      <Text>Homescreen</Text>
    </View>
  );
};

const profilescreen = () => {
  return (
    <View>
      <Text>Profilescreen</Text>
    </View>
  );
};

const tab = createBottomTabNavigator();

export default function TabNavigationDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tab Navigation Demo</Text>

      <tab.Navigator>
        <tab.Screen name="Home" component={homescreen} />
        <tab.Screen name="Profile" component={profilescreen} />
      </tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1134c1",
    justifyContent: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginTop: 10,
  },
});
