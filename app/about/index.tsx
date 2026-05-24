import { Image } from "expo-image";
import { Link } from "expo-router";
import React from "react";
import { Text, View, StyleSheet } from "react-native";

const index = () => {
  return (
    <View>
      <Text>About Screen</Text>
      <Link href={"../"}>Go to Home</Link>
      <Image
        source={require("../../assets/images/icon.png")}
        style={styles.image}
      />
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
  },
});
