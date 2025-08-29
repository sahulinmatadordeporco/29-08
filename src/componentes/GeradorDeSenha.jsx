import React, { useState } from "react";

export default function GeradorDeSenha() {
  const caracteres = "abcdefghijklmnopqrstuvwxyz0123456789";

  const gerarSenha = () => {
    let senha = "";
    for (let i = 0; i < 8; i++) {
      const index = Math.floor(Math.random() * caracteres.length);
      senha += caracteres[index];
    }
    return senha;
  };

  const [senha, setSenha] = useState(gerarSenha());

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Gerador de Senha</h2>
      <h1 style={{ letterSpacing: "3px" }}>{senha}</h1>
      <button
        onClick={() => setSenha(gerarSenha())}
        style={{
          padding: "10px 20px",
          backgroundColor: "#FF5722",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Gerar Nova Senha
      </button>
    </div>
  );
}
