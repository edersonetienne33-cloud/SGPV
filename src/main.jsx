

import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <div className="app">
      <header>
        <h1>SGPV</h1>
        <p>Service de Gestion des Points de Vente</p>
      </header>

      <main>
        <h2>Bienvenue sur SGPV</h2>
        <p>Plateforme de gestion centralisée</p>

        <section className="modules">
          <div>SANTRAL</div>
          <div>ADM</div>
          <div>AJAN</div>
          <div>BRANCH</div>
          <div>LIY</div>
          <div>MACHIN</div>
          <div>TIRAJ</div>
          <div>STATISTIK</div>
          <div>LIMIT BOUL</div>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
