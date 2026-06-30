import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Settings() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Welcome to Settings</Text>
      <Button
        title="Go Back to Dashboard"
        onPress={() => router.push("/(main)/dashboard")}
      />
    </View>
  );
}
