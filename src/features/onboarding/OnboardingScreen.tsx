import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useState } from "react";
import { View } from "react-native";
import { ROUTES } from "../../Routes/routes";
import { Button } from "../../shared/ui/Button";
import { Spacer } from "../../shared/ui/Spacer";
import { OnboardingSlide } from "./components/OnboardingSlide";

const OnboardingScreen = ({ navigation }: NativeStackScreenProps<any>) => {
  const [step, setStep] = useState(0);

  const slides = ["Welcome to the App", "This app has premium content"];

  const onContinue = () => {
    if (step === slides.length - 1) {
      navigation.navigate(ROUTES.PAYWALL);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <OnboardingSlide text={slides[step]} />
      <Spacer />
      <Button title="Continue" onPress={onContinue} />
      <Spacer height={32} />
    </View>
  );
};

export default OnboardingScreen;
