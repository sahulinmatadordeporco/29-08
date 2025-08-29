import React, { useState } from "react";

export default function GeradorDeCores() {
  const [cor, setCor] = useState(`#${Math.random().toString(16).slice(2, 8)}`);

  const gerarCor = () => {
    setCor(`#${Math.random().toString(16).slice(2, 8)}`);
  };

  return (
    <div
      style={{
        backgroundColor: cor,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h1 style={{ color: "white", textShadow: "1px 1px 3px black" }}>{cor}</h1>
      <button
        onClick={gerarCor}
        style={{
          padding: "10px 20px",
          backgroundColor: "#000",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Gerar Nova Cor
      </button>
    </div>
  );
}
