import { useAuth } from "@clerk/expo";
import { Redirect, Tabs } from "expo-router";
import { SymbolView } from "expo-symbols";

export default function HomeLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return null;
  if (!isSignedIn) return <Redirect href="/welcome" />;

  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#2563eb" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Shopping list",
          tabBarLabel: "List",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "cart", android: "shopping_cart", web: "shopping_cart" }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
      
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "person", android: "person", web: "person" }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}