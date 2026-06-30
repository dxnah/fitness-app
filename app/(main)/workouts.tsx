import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Workouts() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Workouts</Text>
      <Button title="Go to Progress" onPress={() => router.push("./progress/progress")} />
    </View>
  );
}
