import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { ROUTES } from "../../Routes/routes";

export const GoToHomeButton = () => {
  const navigation = useNavigation<any>();

  const handlePress = () => {
    navigation.navigate(ROUTES.PAYWALL);
  };

  return (
    <Pressable style={styles.button} onPress={handlePress}>
      <Text style={styles.text}>Go to Home</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#000",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "center",
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
