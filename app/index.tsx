import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";

import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { AppButton } from "@/components/ui/AppButton";
import { AppTextInput } from "@/components/ui/AppTextInput";
import { useAuth } from "@/hooks/use-auth";

export default function SignInScreen() {
  const router = useRouter();

  const { authState, signIn, authErrorMessage, clearAuthError } = useAuth();

  const [usernameValue, setUsernameValue] = useState<string>("");

  const [passwordValue, setPasswordValue] = useState<string>("");

  const [formErrorMessage, setFormErrorMessage] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (authState.isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [authState.isAuthenticated, router]);

  useEffect(() => {
    if (authErrorMessage.length > 0) {
      setFormErrorMessage(authErrorMessage);
    }
  }, [authErrorMessage]);

  const handleUsernameChange = (nextValue: string) => {
    setUsernameValue(nextValue);

    if (formErrorMessage.length > 0) {
      setFormErrorMessage("");
    }

    if (authErrorMessage.length > 0) {
      clearAuthError();
    }
  };

  const handlePasswordChange = (nextValue: string) => {
    setPasswordValue(nextValue);

    if (formErrorMessage.length > 0) {
      setFormErrorMessage("");
    }

    if (authErrorMessage.length > 0) {
      clearAuthError();
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting) {
      return;
    }

    if (
      usernameValue.trim().length === 0 ||
      passwordValue.trim().length === 0
    ) {
      setFormErrorMessage("Please provide both username and password");

      return;
    }

    setIsSubmitting(true);

    setFormErrorMessage("");

    clearAuthError();

    const isAuthenticated = await signIn({
      username: usernameValue,
      password: passwordValue,
    });

    setIsSubmitting(false);

    if (!isAuthenticated) {
      if (authErrorMessage.length > 0) {
        setFormErrorMessage(authErrorMessage);
      } else {
        setFormErrorMessage("Invalid username or password");
      }

      return;
    }

    router.replace("/dashboard");
  };

  let errorElement = null;

  if (formErrorMessage.length > 0) {
    errorElement = (
      <View className="mb-6 rounded-2xl border border-rose-500/40 bg-rose-500/15 px-4 py-3">
        <Text className="text-sm font-semibold text-rose-200">
          {formErrorMessage}
        </Text>
      </View>
    );
  }

  let keyboardBehavior: "height" | "position" | "padding" | undefined =
    undefined;

  if (Platform.OS === "ios") {
    keyboardBehavior = "padding";
  }

  let submitButtonLabel = "Access Dashboard";

  if (isSubmitting) {
    submitButtonLabel = "Signing In";
  }

  return (
    <ScreenContainer>
      <KeyboardAvoidingView className="flex-1" behavior={keyboardBehavior}>
        <View className="flex-1 justify-center">
          <View className="mb-12">
            <View className="mb-6 h-20 w-20 items-center justify-center rounded-3xl border border-emerald-500/40 bg-emerald-500/20">
              <View className="h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500">
                <Text className="text-2xl font-black uppercase tracking-[0.3em] text-slate-950">
                  ET
                </Text>
              </View>
            </View>
            <Text className="text-3xl font-bold text-slate-100">
              Expense Tracker
            </Text>
            <Text className="mt-2 text-base font-medium text-slate-400">
              Sign in with your administrator credentials to manage transparent
              finances.
            </Text>
          </View>
          {errorElement}
          <AppTextInput
            label="Username"
            placeholder="Enter admin"
            value={usernameValue}
            onChangeText={handleUsernameChange}
            autoCapitalize="none"
            iconName="account"
          />
          <AppTextInput
            label="Password"
            placeholder="Enter password"
            value={passwordValue}
            onChangeText={handlePasswordChange}
            secureTextEntry
            iconName="lock"
          />
          <View className="mt-6">
            <AppButton
              label={submitButtonLabel}
              onPress={handleSubmit}
              iconName="arrow-right"
              disabled={isSubmitting}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}
