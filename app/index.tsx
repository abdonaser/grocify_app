import { Image } from "expo-image";
import { Link, router } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text className="text-yellow-500 text-2xl font-bold mb-4">
        NativeWind Test
      </Text>

      <Text
        className="
        text-orange-500
        text-2xl
        font-bold
        mb-4
          "
      >
        Edit app/index.tsx to edit this screen.afdsadfsdfsdf
      </Text>
      <Link href={"/about"}>Go to about</Link>
      <Link href={"/contact"} style={styles.link}>
        Go to Contact
      </Link>
      <TouchableOpacity onPress={() => router.push("/contact")}>
        <Text style={styles.link}>Go to Contact TouchableOpacity</Text>
      </TouchableOpacity>
      <Pressable
        onPress={() => router.push("/contact")}
        style={styles.container}
      >
        <Image
          source={require("../assets/images/icon.png")}
          style={styles.image}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "red",
    borderRadius: 10,
    padding: 10,
  },

  image: {
    width: 100,
    height: 100,
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 50,
    marginTop: 20,
  },
  link: {
    color: "blue",
    textDecorationLine: "underline",
    marginTop: 10,
    cursor: "copy",
  },
});
