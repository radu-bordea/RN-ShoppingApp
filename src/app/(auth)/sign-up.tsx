import { useSignUp } from "@clerk/expo";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function SignUp() {
  const { signUp } = useSignUp();
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [message, setMessage] = useState("");

  const handleSignUp = async () => {
    setMessage("");
    const { error } = await signUp.password({ emailAddress, password });
    if (error) return setMessage(error.message);

    const { error: sendError } = await signUp.verifications.sendEmailCode();
    if (sendError) return setMessage(sendError.message);

    setIsVerifying(true);
  };

  const handleVerify = async () => {
    setMessage("");
    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (error) return setMessage(error.message);

    if (signUp.status !== "complete") {
      return setMessage(`Missing: ${signUp.missingFields.join(", ")}`);
    }

    const { error: finalizeError } = await signUp.finalize();
    if (finalizeError) setMessage(finalizeError.message);
  };

  return (
    <View className="flex-1 justify-center gap-3 p-6">
      {isVerifying ? (
        <>
          <TextInput
            className="rounded-lg border border-gray-300 p-3"
            placeholder="Code from your email"
            value={code}
            onChangeText={setCode}
            keyboardType="numeric"
          />
          <Button title="Verify" onPress={handleVerify} />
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
          <Button title="Create account" onPress={handleSignUp} />
        </>
      )}
      {message ? <Text className="text-red-500">{message}</Text> : null}

      {/* Clerk needs this for bot protection on web */}
      <View nativeID="clerk-captcha" />
    </View>
  );
}