import React, { useState, useMemo } from "react";

export default function AdivinheONumero() {
  const numeroSecreto = useMemo(() => Math.floor(Math.random() * 50) + 1, []);
  const [palpite, setPalpite] = useState("");

  const verificarPalpite = () => {
    const numero = parseInt(palpite);
    if (isNaN(numero)) {
      alert("Digite um número válido!");
      return;
    }
    if (numero === numeroSecreto) {
      alert("🎉 Correto! Você acertou o número!");
    } else if (numero < numeroSecreto) {
      alert("🤔 Seu palpite foi muito baixo.");
    } else {
      alert("🤔 Seu palpite foi muito alto.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Adivinhe o Número (1 a 50)</h2>
      <input
        type="number"
        value={palpite}
        onChange={(e) => setPalpite(e.target.value)}
        placeholder="Digite seu palpite"
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "20px",
          textAlign: "center",
        }}
      />
      <br />
      <button
        onClick={verificarPalpite}
        style={{
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Adivinhar!
      </button>
    </div>
  );
}
