import { useState } from "react";
import { Text, TextInput, Button, SafeAreaView } from "react-native";

const API_URL = "http://192.168.1.XXX:5000/api";

export default function AddProductScreen({ token }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("0");
  const [category_id, setCategory] = useState("1");
  const [image_url, setImage] = useState("");

  const addProduct = async () => {
    await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        title,
        price: Number(price),
        category_id,
        image_url
      })
    });

    alert("İlan eklendi");
  };

  return (
    <SafeAreaView style={{ padding: 20 }}>
      <Text>Yeni İlan</Text>
      <TextInput placeholder="Başlık" onChangeText={setTitle} />
      <TextInput placeholder="Fiyat (0 = Bağış)" onChangeText={setPrice} />
      <TextInput placeholder="Kategori ID" onChangeText={setCategory} />
      <TextInput placeholder="Resim URL" onChangeText={setImage} />
      <Button title="Ekle" onPress={addProduct} />
    </SafeAreaView>
  );
}
