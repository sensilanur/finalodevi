import { useState } from "react";
import { View, Text, TextInput, Button, Alert, SafeAreaView } from "react-native";
import { login } from "../services/api";

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const data = await login(email, password);
    if (data.token) {
      onLogin(data.token);
    } else {
      Alert.alert("Hata", "Giriş başarısız");
    }
  };

  return (
    <SafeAreaView style={{ padding: 20 }}>
      <Text>Giriş Yap</Text>

      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Şifre" secureTextEntry onChangeText={setPassword} />

      <Button title="Giriş" onPress={handleLogin} />
    </SafeAreaView>
  );
}
