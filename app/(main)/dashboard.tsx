import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Dashboard() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Dashboard</Text>
      <Text style={{ fontSize: 18 }}>Group 3 - Fitness Tracker App (IT3R12)</Text>
      <Text style={{ fontSize: 17 }}>Members:</Text>
      <Text>Cupal, Tiffanie Claire</Text>
      <Text>Caburatan, Dinah</Text>
      <Text>Soler, Florie Jayne</Text>
      <Text style={{ marginBottom: 20 }}>Mirasol, Alyana</Text>

      <Button 
        title="Go to Workouts" 
        onPress={() => router.push("/(main)/workouts")} />
    </View>
  );
}
