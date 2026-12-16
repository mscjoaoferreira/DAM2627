import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import Products from "./pages/products";
import NewProduct from "./pages/new-product";
import EditProduct from "./pages/edit-product";
import Clients from "./pages/clients";
import NewClient from "./pages/new-client";
import EditClient from "./pages/edit-client"; 
import NotFound from "./pages/not-found";


export default function App() {
  return <>
    <nav>
      <Link to="/">Início</Link> | 
      <Link to="/products">Produtos</Link> | 
      <Link to="/clients">Clientes</Link> | 
      <Link to="/about">Sobre</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/new" element={<NewProduct />} />
      <Route path="/products/edit/:id" element={<EditProduct />} />
      <Route path="/clients" element={<Clients />} />
      <Route path="/clients/new" element={<NewClient />} /> 
      <Route path="/clients/edit/:id" element={<EditClient />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>;
}
