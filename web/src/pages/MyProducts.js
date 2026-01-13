import { useEffect, useState } from "react";

function MyProducts() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Token yok. Lütfen tekrar giriş yap.");
      return;
    }

    fetch("http://localhost:5000/api/products/my", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Yetkisiz (401)");
        setProducts(data);
      })
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h2>Benim Ürünlerim</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}

      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #aaa", margin: 5, padding: 5 }}>
          <b>{p.title}</b> – {p.price} TL
        </div>
      ))}
    </div>
  );
}

export default MyProducts;
