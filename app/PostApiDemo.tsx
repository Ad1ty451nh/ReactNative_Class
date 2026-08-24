import { Button, StyleSheet, Text, View } from "react-native";

export default function PostApiDemo() {
  const postApiData = () => {
    const apiData = { id: "1", name: "Aditya" };

    const arr = [];

    for (var key in apiData) {
      const encodeKey = encodeURIComponent(key);
      const encodeValue = encodeURIComponent(encodeKey[key]);
      arr.push(encodeKey + "=" + encodeValue);
    }

    arr.join("&")

    fetch("https://jsonplaceholder.typicode.com/posts", { method: "POST",  }); // specifying the method as POST to send data to the API
    //   .then((response) => response.json())
    //   .then((json) => {
    //     alert(JSON.stringify(json));
    //   })
    //   .catch((error) => {
    //     console.error("Error fetching API data:", error);
    //   });
  };
  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>Post API Demo</Text>
      <Text style={styles.titleTextsmall}>
        This is a simple demo of making a POST API call.
      </Text>
      <Button title="Make POST Request" onPress={postApiData} />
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
