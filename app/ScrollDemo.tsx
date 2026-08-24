import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ScrollDemo() {
  return (
    <View>
      <ScrollView>
        <Text>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam
          repellat temporibus fugiat quas aliquid esse quo obcaecati, dict0a
          ipsum autem asperiores ducimus culpa harum aut vero, dolore maiores!
          Quasi, labore. Lorem ipsum dolor sit amet consectetur adipisicing
          elit. Ipsum recusandae sapiente ea eos, explicabo odit maxime officia
          nemo iste itaque, ex asperiores saepe in nisi distinctio debitis fugit
          necessitatibus reprehenderit. Lorem ipsum dolor sit amet consectetur,
          adipisicing elit. Maxime impedit earum blanditiis vero, ipsa deleniti
          facere adipisci temporibus soluta dolores quisquam corrupti! Ab iste
          dolor hic voluptates, provident itaque saepe. Lorem ipsum dolor sit
          amet consectetur adipisicing elit. Facere esse animi delectus iusto
          labore, corrupti itaque sunt porro reprehenderit ullam quas ad
          nesciunt quisquam, possimus eveniet, est blanditiis minima hic! Lorem
          ipsum dolor sit amet consectetur adipisicing elit. Quisquam iure
          tenetur accusamus aut voluptatibus nulla. Dolores modi doloremque id
          eius libero eos minima hic velit quod assumenda, quia exercitationem
          ipsum? Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Cumque, tempora alias eaque recusandae aut tempore. Quisquam dolor
          natus laboriosam itaque incidunt ullam exercitationem aut dolorem modi
          laborum, laudantium numquam deserunt.
        </Text>
      </ScrollView>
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
