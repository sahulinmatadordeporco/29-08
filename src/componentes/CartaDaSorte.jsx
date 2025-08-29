import React, { useState } from "react";

export default function CartaDaSorte() {
  const [numero, setNumero] = useState(Math.floor(Math.random() * 100) + 1);

  const gerarCarta = () => {
    setNumero(Math.floor(Math.random() * 100) + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Sua Carta da Sorte de Hoje</h2>
      <h1>{numero}</h1>
      <button
        onClick={gerarCarta}
        style={{
          padding: "10px 20px",
          backgroundColor: "#6200ee",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Nova Carta
      </button>
    </div>
  );
}
