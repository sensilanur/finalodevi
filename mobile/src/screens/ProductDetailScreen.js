import { View, Text, SafeAreaView } from "react-native";

export default function ProductDetailScreen({ product }) {
  return (
    <SafeAreaView style={{ padding: 20 }}>
      <Text>{product.title}</Text>
      <Text>Fiyat: {product.price === 0 ? "Bağış" : product.price + " TL"}</Text>
      <Text>Kategori: {product.category || "Yok"}</Text>
    </SafeAreaView>
  );
}
