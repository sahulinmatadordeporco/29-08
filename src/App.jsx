import { useState } from "react";
import CartaDaSorte from "./componentes/CartaDaSorte";
import GeradorDeCores from "./componentes/GeradorDeCores";
import ListaDeCompras from "./componentes/ListaDeCompras";
import AdivinheONumero from "./componentes/AdivinheONumero";
import GeradorDeSenha from "./componentes/GeradorDeSenha";

function App() {
  const [tela, setTela] = useState(null);

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      {!tela && (
        <>
          <h1>Exercícios de Programação de Aplicativos</h1>
          <button onClick={() => setTela("carta")}>Questão 1 - Carta da Sorte</button>
          <br /><br />
          <button onClick={() => setTela("cores")}>Questão 2 - Gerador de Cores</button>
          <br /><br />
          <button onClick={() => setTela("lista")}>Questão 3 - Lista de Compras</button>
          <br /><br />
          <button onClick={() => setTela("adivinhe")}>Questão 4 - Adivinhe o Número</button>
          <br /><br />
          <button onClick={() => setTela("senha")}>Questão 5 - Gerador de Senha</button>
        </>
      )}

      {tela === "carta" && (
        <>
          <CartaDaSorte />
          <button onClick={() => setTela(null)}>⬅ Voltar</button>
        </>
      )}

      {tela === "cores" && (
        <>
          <GeradorDeCores />
          <button onClick={() => setTela(null)}>⬅ Voltar</button>
        </>
      )}

      {tela === "lista" && (
        <>
          <ListaDeCompras />
          <button onClick={() => setTela(null)}>⬅ Voltar</button>
        </>
      )}

      {tela === "adivinhe" && (
        <>
          <AdivinheONumero />
          <button onClick={() => setTela(null)}>⬅ Voltar</button>
        </>
      )}

      {tela === "senha" && (
        <>
          <GeradorDeSenha />
          <button onClick={() => setTela(null)}>⬅ Voltar</button>
        </>
      )}
    </div>
  );
}

export default App;
