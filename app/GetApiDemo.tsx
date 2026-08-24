import { Button, StyleSheet, Text, View } from "react-native";

export default function GetApiDemo() {
  const getApiData = () => {
    fetch("https://jsonplaceholder.typicode.com/posts", { method: "GET" }) // specifying the method as GET to fetch data from the API
      .then((response) => response.json())
      .then((json) => {
        alert(JSON.stringify(json));
      })
      .catch((error) => {
        console.error("Error fetching API data:", error);
      });
  };
  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>Get API Demo</Text>
      <Text style={styles.titleTextsmall}>
        This is a simple demo of making a GET API call.
      </Text>
      <Button title="Make GET Request" onPress={getApiData} />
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

// To fetch the data from API , fetch method is used.We can also pass the parameter of method like get and post. To check the data will use .json method and to convert into string we will use json.stringify.
