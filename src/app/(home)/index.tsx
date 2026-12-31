import { Text, View } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <Text className="text-lg text-gray-500">Your list is empty</Text>
    </View>
  );
}