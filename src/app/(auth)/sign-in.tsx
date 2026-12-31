import { useSignIn } from "@clerk/expo";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function SignIn() {
  const { signIn } = useSignIn();
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [needsCode, setNeedsCode] = useState(false);
  const [message, setMessage] = useState("");

  const finish = async () => {
    const { error } = await signIn.finalize();
    if (error) setMessage(error.message);
  };

  const handleSignIn = async () => {
    setMessage("");
    const { error } = await signIn.password({ emailAddress, password });
    if (error) return setMessage(error.message);

    if (signIn.status === "complete") return finish();

    // Clerk can ask for an email code when you log in on a new device
    if (signIn.status === "needs_client_trust") {
      const { error: sendError } = await signIn.mfa.sendEmailCode();
      if (sendError) return setMessage(sendError.message);
      return setNeedsCode(true);
    }

    setMessage(`Extra step needed: ${signIn.status}`);
  };

  const handleCode = async () => {
    setMessage("");
    const { error } = await signIn.mfa.verifyEmailCode({ code });
    if (error) return setMessage(error.message);
    await finish();
  };

  return (
    <View className="flex-1 justify-center gap-3 p-6">
      {needsCode ? (
        <>
          <TextInput
            className="rounded-lg border border-gray-300 p-3"
            placeholder="Code from your email"
            value={code}
            onChangeText={setCode}
            keyboardType="numeric"
          />
          <Button title="Verify" onPress={handleCode} />
        </>
      ) : (
        <>
          <TextInput
            className="rounded-lg border border-gray-300 p-3"
            placeholder="Email"
            value={emailAddress}
            onChangeText={setEmailAddress}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TextInput
            className="rounded-lg border border-gray-300 p-3"
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <Button title="Log in" onPress={handleSignIn} />
        </>
      )}
      {message ? <Text className="text-red-500">{message}</Text> : null}
    </View>
  );
}