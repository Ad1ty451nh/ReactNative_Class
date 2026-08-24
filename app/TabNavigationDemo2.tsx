import { createBottomTabNavigator } from "expo-router/build/react-navigation/bottom-tabs";
import { StyleSheet, Text, View } from "react-native";
import ScrollDemo from "./ScrollDemo";
import SliderDemo from "./SliderDemo";
import Task4 from "./Task4";

const tab = createBottomTabNavigator();

export default function TabNavigationDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tab Navigation Demo</Text>

      <tab.Navigator
        initialRouteName="Scroll"
        activeColor="#e91e63"
        labelStyle={{ fontSize: 12 }}>
        <tab.Screen
          name="Scroll"
          component={ScrollDemo}
          options={{ tabBarLabel: "Scroll", tabBarIcon: () => {<MaterialCommunityIcons name="scroll" size={20} /> } }}
        />
        <tab.Screen
          name="Slider"
          component={SliderDemo}
          options={{ tabBarLabel: "Slider", tabBarIcon: () => {<MaterialCommunityIcons name="slider" size={20} /> } }}
        />
        <tab.Screen
          name="task4"
          component={Task4}
          options={{ tabBarLabel: "Task 4", tabBarIcon: () => <Text>📝</Text> }}
        />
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
