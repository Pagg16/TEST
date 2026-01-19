import React from "react";
import RootNavigator from "../navigation/RootNavigator";
import { SubscriptionProvider } from "../shared/context/SubscriptionContext";

export default function App() {
  return (
    <SubscriptionProvider>
      <RootNavigator />
    </SubscriptionProvider>
  );
}
