import { useState } from "react";

import {
    Share,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
export default function ShareAPIDemo() {
  const [textToShare, setTextToShare] = useState("");

  const onShare = async () => {
    try {
      await Share.share({
        message: textToShare,
      });
    } catch (error) {
      alert(error instanceof Error ? error.message : String(error));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>Share API Demo</Text>

      <TextInput
        style={styles.textInput}
        placeholder="Enter text to share"
        value={textToShare}
        onChangeText={(text) => setTextToShare(text)}
      />
      <TouchableOpacity style={styles.buttonStyle} onPress={onShare}>
        <Text style={styles.buttonTextStyle}>Share</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "brown",
    padding: 10,
    textAlign: "center",
  },

  titleText: {
    fontSize: 22,
    padding: 40,
    textAlign: "center",
    fontWeight: "bold",
    backgroundColor: "white",
  },
  titleTextsmall: {
    marginVertical: 8,
    fontSize: 16,
  },
  buttonStyle: {
    justifyContent: "center",
    marginTop: 15,
    padding: 10,
    backgroundColor: "white",
    marginRight: 2,
    marginLeft: 2,
  },
  buttonTextStyle: {
    color: "blue",
    textAlign: "center",
  },
  textInput: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    width: "100%",
    paddingHorizontal: 10,
  },
});
