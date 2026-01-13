const API_URL = "http://192.168.1.XXX:5000/api";
// ↑ bilgisayarının IP’si (localhost OLMAZ!)

export const login = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return res.json();
};

export const getProducts = async (token) => {
  const res = await fetch(`${API_URL}/products`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.json();
};

export const addProduct = async (token, data) => {
  const res = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
};
