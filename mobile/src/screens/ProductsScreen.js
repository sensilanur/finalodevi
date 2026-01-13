import { useEffect, useState } from "react";
import { SafeAreaView, Text, FlatList, View, ActivityIndicator } from "react-native";

const API_URL = "http://192.168.1.11:5000/api";

export default function ProductsScreen({ token, onSelect }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/products`);
        const data = await res.json();

        // ✅ FlatList mutlaka array ister
        if (Array.isArray(data)) setProducts(data);
        else setProducts([]);

      } catch (e) {
        console.log("FETCH ERROR:", e);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
        Ürünler
      </Text>

      {products.length === 0 ? (
        <Text>Ürün bulunamadı.</Text>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={{ borderWidth: 1, padding: 10, marginBottom: 8, borderRadius: 8 }}>
              <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
              <Text>
                {item.price === 0 ? "Bağış" : `${item.price} TL`}
              </Text>
              <Text>Kategori: {item.category || "Yok"}</Text>

              {/* token varsa detaya izin ver */}
              {token ? (
                <Text
                  style={{ marginTop: 6, textDecorationLine: "underline" }}
                  onPress={() => onSelect && onSelect(item)}
                >
                  Detayı Gör
                </Text>
              ) : (
                <Text style={{ marginTop: 6, fontStyle: "italic" }}>
                  Detay için giriş yap
                </Text>
              )}
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}
