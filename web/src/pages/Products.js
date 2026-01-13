import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/products", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Ürünler</h2>

      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ccc", margin: 5, padding: 5 }}>
          <b>{p.title}</b> – {p.price} TL
          <div>Kategori: {p.category || "Yok"}</div>
        </div>
      ))}
    </div>
  );
}

export default Products;
