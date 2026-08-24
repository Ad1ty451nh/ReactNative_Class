import { createNativeStackNavigator } from "expo-router/build/react-navigation/native-stack";
import { Button, StyleSheet, Text, View } from "react-native";

const HomeScreen = ({ navigation }: any) => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Home Screen</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate("Details Screen")}
      />
    </View>
  );
};

const DetailsScreen = ({ navigation }: any) => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Details Screen</Text>
      <Button title="Go to Home Screen" onPress={() => navigation.goBack()} />
    </View>
  );
};

export default function StackNavigationDemo() {
  const stack = createNativeStackNavigator();
  return (
    <View style={styles.container}>
      <stack.Navigator>
        <stack.Screen name="Home Screen" component={HomeScreen} />
        <stack.Screen name="Details Screen" component={DetailsScreen} />
      </stack.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
    backgroundColor: "#21aaa6",
  },
});
