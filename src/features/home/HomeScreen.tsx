import { GoToHomeButton } from "@/src/shared/ui/GoToHomeButton";
import React from "react";
import { View, Text, FlatList } from "react-native";

const HomeScreen = () => {
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Premium Content</Text>
      <GoToHomeButton />
      <FlatList
        data={["Item 1", "Item 2", "Item 3"]}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Text style={{ marginBottom: 8 }}>{item}</Text>
        )}
      />
    </View>
  );
};

export default HomeScreen;
