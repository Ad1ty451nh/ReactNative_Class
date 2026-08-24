import { LinearGradient } from "expo-linear-gradient";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Task4() {
  return (
    <LinearGradient
      colors={["#1E0C16", "#451216", "#341214"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={{
            uri: "https://wallpaperaccess.com/full/18140782.jpg",
          }}
          style={styles.profileImage}
        />

        <Text style={styles.name}>LEWIS HAMILTON</Text>
        <Text style={styles.role}>British Formula one Driver</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>lewishamilton@gmail.com</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>IG Handle</Text>
          <Text style={styles.value}>@lewishamilton</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Current Team</Text>
          <Text style={styles.value}>Scuderia Ferrari</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>About Him</Text>
          <Text style={styles.value}>
            Sir Lewis Carl Davidson Hamilton is a British racing driver who
            competes in Formula One for Ferrari. Hamilton has won a joint-record
            seven Formula One World Drivers' Championship titles, tied with
            Michael Schumacher and holds the records for most wins, pole
            positions, and podium finishes, among others.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 10,
    marginBottom: 15,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
  },
  role: {
    fontSize: 16,
    color: "gray",
    marginBottom: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#c39b22",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: "#ffffff",
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
  },
});
