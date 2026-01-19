import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ROUTES } from "../Routes/routes";

import RedirectAuthirization from "@/src/features/onboarding/components/redirectAuthorization";
import HomeScreen from "../features/home/HomeScreen";
import OnboardingScreen from "../features/onboarding/OnboardingScreen";
import  PaywallScreen  from "../features/paywall/PaywallScreen";
import { RootStackParamList } from "../types/types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.REDIRECT}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={ROUTES.REDIRECT} component={RedirectAuthirization} />
      <Stack.Screen name={ROUTES.HOME} component={HomeScreen} />
      <Stack.Screen name={ROUTES.ONBOARDING} component={OnboardingScreen} />
      <Stack.Screen name={ROUTES.PAYWALL} component={PaywallScreen} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
