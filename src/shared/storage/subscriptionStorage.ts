import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../constants/keys";

export const saveSubscription = async (value: boolean) => {
  await AsyncStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, JSON.stringify(value));
};

export const getSubscription = async (): Promise<boolean> => {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.SUBSCRIPTION);
  return value === "true";
};

export const savePlan = async (plan: "month" | "year") => {
  await AsyncStorage.setItem(STORAGE_KEYS.SUBSCRIPTION_PLAN, plan);
};

export const getPlan = async (): Promise<"month" | "year" | null> => {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.SUBSCRIPTION_PLAN);
  if (value === "month" || value === "year") return value;
  return null;
};
