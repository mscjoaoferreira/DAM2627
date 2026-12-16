import { Link } from "react-router-dom";
import DinoGame from "../components/dino-game";

export default function NotFound() {
  return (
    <main style={{ textAlign: "center" }}>

      <h1>404</h1>

      <h2>Página não encontrada</h2>

      <p>
        Enquanto procura o caminho certo,
        divirta-se um pouco!
      </p>

      <DinoGame />

      <p>
        Clique no jogo e pressione a barra de espaço.
      </p>

      <Link to="/">
        Voltar à página inicial
      </Link>

    </main>
  );
}