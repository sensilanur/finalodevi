import { useState } from "react";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import ProductsScreen from "./src/screens/ProductsScreen";
import ProductDetailScreen from "./src/screens/ProductDetailScreen";
import AddProductScreen from "./src/screens/AddProductScreen";

export default function App() {
  const [token, setToken] = useState(null);
  const [screen, setScreen] = useState("products");
  const [selected, setSelected] = useState(null);

  if (!token && screen === "login")
    return <LoginScreen onLogin={setToken} />;

  if (!token && screen === "register")
    return <RegisterScreen onBack={() => setScreen("login")} />;

  if (screen === "detail")
    return <ProductDetailScreen product={selected} />;

  if (screen === "add")
    return <AddProductScreen token={token} />;

  return (
    <ProductsScreen
      token={token}
      onSelect={(p) => {
        setSelected(p);
        setScreen("detail");
      }}
    />
  );
}
