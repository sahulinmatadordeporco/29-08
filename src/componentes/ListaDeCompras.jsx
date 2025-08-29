import React from "react";

export default function ListaDeCompras() {
  const itens = ["Pão", "Leite", "Ovos", "Café", "Arroz"];

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Lista de Compras</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {itens.map((item) => (
          <li key={Math.random().toString()} style={{ fontSize: "18px", margin: "8px 0" }}>
            • {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
