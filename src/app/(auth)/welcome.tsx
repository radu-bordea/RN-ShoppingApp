import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Welcome() {
  return (
    <View className="flex-1 items-center justify-center gap-4 p-6">
      <Text className="text-3xl font-bold">Shopping List</Text>
      <Link href="/sign-in" className="text-lg text-blue-600">Log in</Link>
      <Link href="/sign-up" className="text-lg text-blue-600">Create account</Link>
    </View>
  );
}