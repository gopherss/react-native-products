import { useThemeColor } from "@/hooks/use-theme-color";
import { useAuthStore } from "@/presentation/auth/store/useAuthStore";
import { ThemedText } from "@/presentation/theme/components/themed-text";
import ThemedButton from "@/presentation/theme/components/ThemedButton";
import ThemedLink from "@/presentation/theme/components/ThemedLink";
import ThemedTextInput from "@/presentation/theme/components/ThemedTextInput";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  useWindowDimensions,
  View,
} from "react-native";
import { Toast } from "toastify-react-native";
import ToastManager from "toastify-react-native/components/ToastManager";

interface Form {
  email: string;
  password: string;
  fullName: string;
}

const RegisterScreen = () => {
  const { register } = useAuthStore();
  const { height } = useWindowDimensions();
  const backgroundColor = useThemeColor({}, "background");
  const [isPosting, setIsPosting] = useState<boolean>(false);

  const [form, setForm] = useState<Form>({
    email: "",
    password: "",
    fullName: "",
  });

  const onRegsiter = async () => {
    const { email, password, fullName } = form;

    console.log(form);

    if (email.length === 0 || password.length === 0 || fullName.length === 0)
      return;

    setIsPosting(true);
    const wasSuccessfull = await register(email, password, fullName);
    setIsPosting(false);

    if (wasSuccessfull) {
      router.replace("/auth/login");
      Toast.success("Registrado con exito!");
      return;
    }

    Toast.error(
      "Revisa tus datos",
      "top",
      <Ionicons name="warning-sharp" size={30} />
    );
  };

  return (
    <KeyboardAvoidingView
      behavior="padding"
      style={{
        flex: 1,
      }}
    >
      <ScrollView
        style={{
          paddingHorizontal: 40,
          backgroundColor: backgroundColor,
        }}
      >
        <View
          style={{
            paddingTop: height * 0.35,
          }}
        >
          <ThemedText type="title">Crear Cuenta</ThemedText>
          <ThemedText style={{ color: "grey" }}>
            Porfavor crea una cuenta para continuar
          </ThemedText>

          <View style={{ marginTop: 20 }}>
            <ThemedTextInput
              placeholder="Nombre Completo"
              autoCapitalize="words"
              icon="person-outline"
              value={form.fullName}
              onChangeText={(value) => setForm({ ...form, fullName: value })}
            />
            <ThemedTextInput
              placeholder="Correo electronico"
              keyboardType="email-address"
              autoCapitalize="none"
              icon="mail-outline"
              value={form.email}
              onChangeText={(value) => setForm({ ...form, email: value })}
            />
            <ThemedTextInput
              placeholder="Contraseña"
              secureTextEntry
              autoCapitalize="none"
              icon="lock-closed-outline"
              value={form.password}
              onChangeText={(value) => setForm({ ...form, password: value })}
            />
          </View>

          <View style={{ marginTop: 10 }} />

          <ThemedButton
            icon="arrow-forward-outline"
            onPress={onRegsiter}
            disabled={isPosting}
          >
            Crear Cuenta
          </ThemedButton>

          <View style={{ marginTop: 50 }} />

          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ThemedText>¿Ya Tienes cuenta?</ThemedText>
            <ThemedLink href="/auth/login" style={{ marginHorizontal: 5 }}>
              Ingresar
            </ThemedLink>
          </View>
        </View>
      </ScrollView>
      <ToastManager />
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;
