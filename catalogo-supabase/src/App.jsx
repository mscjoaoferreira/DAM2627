import { useState, useEffect } from "react";
import { supabase } from "./supabase";
function App() {
  const [produtos, setProdutos] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [preco, setPreco] = useState("");

  
  async function adicionarProduto(event) {
  event.preventDefault();
  if (!titulo.trim() || preco === "" ||
      !Number.isFinite(Number(preco)) || Number(preco) < 0) return;
  const { error } = await supabase.from("produtos").insert({
    title: titulo.trim(), price: Number(preco)
  });
  if (error) { console.log(error); return; }
  setTitulo("");
  setPreco("");
  await carregarProdutos();
}


  
  async function carregarProdutos() {
    const { data, error } = await supabase.from("produtos").select("*");
    console.log("DADOS:", data, "ERRO:", error);
    if (error) return;
    setProdutos(data);
  }
  useEffect(() => { carregarProdutos(); }, []);
  return (
  <main>
    <h1>Catálogo Supabase</h1>
    <p>Total: {produtos.length}</p>
    
    <form onSubmit={adicionarProduto}>
  <input type="text" placeholder="Nome do produto"
    value={titulo} onChange={e => setTitulo(e.target.value)}
    required />
  <input type="number" placeholder="Preço"
    value={preco} onChange={e => setPreco(e.target.value)}
    min="0" step="0.01" required />
  <button type="submit">Adicionar</button>
</form>


    <ul>
      {produtos.map(produto => (
        <li key={produto.id}>
          {produto.title} - {produto.price} €
        </li>
      ))}
    </ul>
  </main>
);

}
export default App;
