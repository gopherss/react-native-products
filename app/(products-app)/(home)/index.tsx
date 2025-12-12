import { useThemeColor } from "@/hooks/use-theme-color";
import { ThemedText } from "@/presentation/theme/components/themed-text";
import React from "react";
import { View } from "react-native";

const HomeScreen = () => {
  const primary = useThemeColor({}, "primary");

  return (
    <View style={{ paddingTop: 100, paddingHorizontal: 50 }}>
      <ThemedText style={{ fontFamily: "KanitBold", color: primary }}>HomeScreen</ThemedText>
      <ThemedText style={{ fontFamily: "KanitRegular" }}>HomeScreen</ThemedText>
      <ThemedText style={{ fontFamily: "KanitThin" }}>HomeScreen</ThemedText>
    </View>
  );
};

export default HomeScreen;
