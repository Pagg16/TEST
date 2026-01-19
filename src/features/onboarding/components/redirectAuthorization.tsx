import { ROUTES } from "@/src/Routes/routes";
import { useSubscription } from "@/src/shared/context/SubscriptionContext";
import { RootStackParamList } from "@/src/types/types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

type Props = NativeStackScreenProps<RootStackParamList, typeof ROUTES.REDIRECT>;

const RedirectAuthorization: React.FC<Props> = ({ navigation }) => {
  const { isLoading, isSubscribed } = useSubscription();

  useEffect(() => {
    if (isLoading) return;

    const timeout = setTimeout(() => {
      navigation.replace(isSubscribed ? "Paywall" : "Onboarding");
    }, 1000);

    return () => clearTimeout(timeout);
  }, [isLoading, isSubscribed, navigation]);

  return (
    <View style={styles.loaderContainer}>
      <ActivityIndicator size="large" color="#000" />
    </View>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default RedirectAuthorization;
