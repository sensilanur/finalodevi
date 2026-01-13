import Login from "./pages/Login";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import MyProducts from "./pages/MyProducts";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Final Ödevi Web</h1>

      <Login />
      <AddProduct />
      <MyProducts />
      <Products />
    </div>
  );
}

export default App;
