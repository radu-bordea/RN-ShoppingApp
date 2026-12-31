import { useAuth, useUser } from "@clerk/expo";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

export default function Profile() {
  const { signOut } = useAuth();
  const { user } = useUser();

  if (!user) return null;

  return (
    <View className="flex-1 items-center gap-3 p-6">
      <Image
        source={user.imageUrl}
        style={{ width: 96, height: 96, borderRadius: 48 }}
      />
      {user.fullName ? (
        <Text className="text-2xl font-bold">{user.fullName}</Text>
      ) : null}
      <Text className="text-base text-gray-500">
        {user.primaryEmailAddress?.emailAddress}
      </Text>

      <Pressable
        className="mt-6 w-full items-center rounded-lg bg-red-500 p-4"
        onPress={() => signOut()}
      >
        <Text className="font-semibold text-white">Log out</Text>
      </Pressable>
    </View>
  );
}