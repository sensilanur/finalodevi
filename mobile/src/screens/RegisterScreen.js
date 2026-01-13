import { useState } from "react";
import { View, Text, TextInput, Button, Alert, SafeAreaView } from "react-native";

const API_URL = "http://192.168.1.XXX:5000/api";

export default function RegisterScreen({ onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (res.ok) {
      Alert.alert("Başarılı", "Kayıt tamamlandı");
      onBack();
    } else {
      Alert.alert("Hata", data.error || "Kayıt başarısız");
    }
  };

  return (
    <SafeAreaView style={{ padding: 20 }}>
      <Text>Kayıt Ol</Text>
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Şifre" secureTextEntry onChangeText={setPassword} />
      <Button title="Kayıt Ol" onPress={register} />
      <Button title="Geri" onPress={onBack} />
    </SafeAreaView>
  );
}
