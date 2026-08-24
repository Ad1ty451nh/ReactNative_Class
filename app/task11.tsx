import { useState } from "react";
import {
    FlatList,
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const cards = [
  {
    id: "1",
    title: "Lewis Hamilton",
    image: "https://4kwallpapers.com/images/walls/thumbs_3t/22120.jpg",
    description:
      "Lewis Hamilton is a British racing driver who competes in Formula One for Scuderia Ferrari. He is widely regarded as one of the greatest drivers in the history of the sport, having won multiple World Championships and breaking numerous records.",
  },
  {
    id: "2",
    title: "Max Verstappen",
    image: "https://i.redd.it/r0zg2ds05k541.jpg",
    description:
      "Max Verstappen is a Dutch racing driver who competes in Formula One for Red Bull Racing. He is known for his aggressive driving style and has won multiple races and championships.",
  },
  {
    id: "3",
    title: "Charles Leclerc",
    image:
      "https://i.pinimg.com/736x/c8/a4/6e/c8a46e26b4b4263b8e891ea53042b55e.jpg",
    description:
      "Charles Leclerc is a Monegasque racing driver who competes in Formula One for Ferrari. He is known for his exceptional driving skills and has won multiple races.",
  },
];

const App = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCard, setSelectedCard] = useState<any>(null);

  const openModal = (item: any) => {
    setSelectedCard(item);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.header}>{item.title}</Text>

            <Image source={{ uri: item.image }} style={styles.image} />

            <Text style={styles.description}>{item.description}</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => openModal(item)}>
              <Text style={styles.buttonText}>View Details</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            {selectedCard && (
              <>
                <Text style={styles.modalTitle}>{selectedCard.title}</Text>

                <Image
                  source={{ uri: selectedCard.image }}
                  style={styles.modalImage}
                />

                <Text style={styles.modalDescription}>
                  {selectedCard.description}
                </Text>

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}>
                  <Text style={styles.buttonText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 10,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    elevation: 5,
  },

  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  image: {
    width: "100%",
    height: 500,
    borderRadius: 10,
  },

  description: {
    marginVertical: 10,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#007AFF",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },

  modalImage: {
    width: "100%",
    height: 400,
    borderRadius: 10,
  },

  modalDescription: {
    fontSize: 16,
    marginVertical: 15,
  },

  closeButton: {
    backgroundColor: "#FF3B30",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
});
