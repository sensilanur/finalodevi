import { useEffect, useState } from "react";

function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  // Kategorileri çek
  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(() => alert("Kategoriler alınamadı"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔒 ZORUNLU KONTROLLER
    if (!title.trim()) {
      alert("Ürün adı boş olamaz");
      return;
    }

    if (!price) {
      alert("Fiyat boş olamaz (0 yazabilirsin)");
      return;
    }

    if (!categoryId) {
      alert("Lütfen bir kategori seç");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Önce giriş yapmalısın");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title: title.trim(),
          price: Number(price),
          category_id: Number(categoryId),
          image_url: imageUrl || null
        })
      });

      const data = await res.json();

      if (!res.ok) {
        alert("Hata: " + (data.error || JSON.stringify(data)));
        return;
      }

      alert("Ürün eklendi 🎉");

      // Formu temizle
      setTitle("");
      setPrice("");
      setCategoryId("");
      setImageUrl("");

      // Listeyi yenile
      window.location.reload();

    } catch (err) {
      alert("Sunucuya bağlanılamadı");
    }
  };

  return (
    <div>
      <h2>Ürün Ekle</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ürün adı"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Fiyat (0 = Bağış)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br /><br />

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">Kategori seç</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <br /><br />

        <input
          type="text"
          placeholder="Resim URL (opsiyonel)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <br /><br />

        <button type="submit">Ekle</button>
      </form>
    </div>
  );
}

export default AddProduct;
