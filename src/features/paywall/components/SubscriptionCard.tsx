import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

type Props = {
  title: string;
  price: string;
  selected?: boolean;
  onPress: () => void;
};

export const SubscriptionCard: React.FC<Props> = ({
  title,
  price,
  selected = false,
  onPress,
}) => {
  return (
    <Pressable
      style={[styles.card, selected && styles.selectedCard]}
      onPress={onPress}
    >
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>

      {selected && (
        <MaterialIcons name="check-circle" size={24} color="#4CAF50" />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  selectedCard: {
    borderColor: "#4CAF50",
    backgroundColor: "#E8F5E9",
  },
  textContainer: {
    flexDirection: "column",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: "#555",
  },
});
