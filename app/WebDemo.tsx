import { StyleSheet, Text, View } from "react-native";
import WebView from "react-native-webview";

export default function WebDemo() {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 20, fontWeight: "bold", color: "black" }}>
        This is a Web Demo
      </Text>
      <WebView source={{ uri: "https://www.example.com" }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
