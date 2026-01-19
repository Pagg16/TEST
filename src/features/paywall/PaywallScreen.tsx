import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { ROUTES } from "../../Routes/routes";
import { useSubscription } from "../../shared/context/SubscriptionContext";
import { Button } from "../../shared/ui/Button";
import { Spacer } from "../../shared/ui/Spacer";
import { SubscriptionCard } from "./components/SubscriptionCard";

type Props = NativeStackScreenProps<any>;

const PaywallScreen: React.FC<Props> = ({ navigation }) => {
  const { subscribe, plan: savedPlan } = useSubscription();
  const [selected, setSelected] = useState<"month" | "year">("month");

  useEffect(() => {
    if (savedPlan) {
      setSelected(savedPlan);
    }
  }, [savedPlan]);

  const handleSubscribe = async () => {
    await subscribe(selected);
    navigation.reset({
      index: 0,
      routes: [{ name: ROUTES.HOME }],
    });
  };

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 16 }}>Choose your plan</Text>

      <SubscriptionCard
        title="Monthly"
        price="$4.99"
        selected={selected === "month"}
        onPress={() => setSelected("month")}
      />

      <SubscriptionCard
        title="Yearly"
        price="$29.99 (save 50%)"
        selected={selected === "year"}
        onPress={() => setSelected("year")}
      />

      <Spacer />
      <Button title="Continue" onPress={handleSubscribe} />
    </View>
  );
};

export default PaywallScreen;
