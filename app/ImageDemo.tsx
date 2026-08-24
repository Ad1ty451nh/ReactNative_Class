import { Image, StyleSheet, Text, View } from "react-native";

export default function ImageDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Image Demo</Text>
      <Image
        style={styles.image}
        source={{
          uri: "https://fullsend.",
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2225c9",
  },
  text: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  image: {
    height: 200,
    width: 200,
  },
});

// To add image from local system require Keyword is used.
// To add image from online source, uri keyword is used
