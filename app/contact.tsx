import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const ContactScreen = () => {
  return (
    <View>
      <Text>contact</Text>
      <Link href={"./"}>Go to Home</Link>
    </View>
  );
};

export default ContactScreen;
