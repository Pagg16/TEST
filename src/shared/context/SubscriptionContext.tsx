import React, { createContext, useContext, useEffect, useState } from "react";
import {
  getSubscription,
  saveSubscription,
  getPlan,
  savePlan,
} from "../storage/subscriptionStorage";

type PlanType = "month" | "year";

type SubscriptionContextValue = {
  isSubscribed: boolean;
  plan: PlanType | null;
  subscribe: (plan: PlanType) => Promise<void>;
  isLoading: boolean;
};

const SubscriptionContext = createContext<SubscriptionContextValue | null>(
  null,
);

export const SubscriptionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [plan, setPlan] = useState<PlanType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const value = await getSubscription();
      const savedPlan = await getPlan();
      setIsSubscribed(value);
      setPlan(savedPlan);
      setIsLoading(false);
    })();
  }, []);

  const subscribe = async (selectedPlan: PlanType) => {
    await saveSubscription(true);
    await savePlan(selectedPlan);
    setIsSubscribed(true);
    setPlan(selectedPlan);
  };

  return (
    <SubscriptionContext.Provider
      value={{ isSubscribed, plan, subscribe, isLoading }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) {
    throw new Error("useSubscription must be used within SubscriptionProvider");
  }
  return ctx;
};
