import { SectionList, StyleSheet, Text, View } from "react-native";

export default function SectionListDemo() {
  const Aditya = [
    {
      title: "Cross Platform",
      data: ["Flutter", "React Native", "Xamarin"],
    },
    {
      title: "Web Development",
      data: ["Django", "Node.js", "React"],
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.text}>SectionList Demo</Text>
      <SectionList
        sections={Aditya}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <Text style={{ padding: 10, fontSize: 20 }}>{item}</Text>
        )}
        renderSectionHeader={({ section }) => (
          <Text
            style={{
              fontSize: 30,
              fontWeight: "bold",
              backgroundColor: "white",
            }}>
            {section.title}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#dde119",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginTop: 10,
  },
});

// Compulsory props of SectionList are sections and renderItem, Key Extractors, Random section header. The sections prop is an array of objects, where each object represents a section and contains a title and data. The renderItem prop is a function that defines how to render each item in the list.
