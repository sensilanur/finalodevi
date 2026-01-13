console.log("API_URL =>", API_URL);
const API_URL = "http://192.168.1.11:5000/api";




export const login = async (data) => {
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      throw new Error("Login isteği başarısız");
    }

    const json = await res.json();
    return json;
  } catch (err) {
    console.error("LOGIN FETCH ERROR 👉", err);
    throw err;
  }
};
