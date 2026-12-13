import { Routes, Route } from "react-router-dom";
import Menu from "./components/menu";
import Home from "./pages/home";
import About from "./pages/about";
import Products from "./pages/products";
import NewProduct from "./pages/new-product";
import EditProduct from "./pages/edit-product";
import NotFound from "./pages/not-found";
export default function App() {
return <><Menu /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/new" element={<NewProduct />} />
    <Route path="/products/edit/:id" element={<EditProduct />} />
    <Route path="/about" element={<About />} />
    <Route path="*" element={<NotFound />} />
  </Routes></>;
}
