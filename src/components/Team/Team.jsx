// src/components/Team/Team.jsx
import Alex from "../../assets/alex.png";

import React from "react";
import "./Team.css";
// import fotoEquipe from '../../assets/sua-foto.jpg'; // Importe a foto da sua equipe aqui

const Team = () => {
  return (
    <section className="team-section">
      <div className="team-container">
        <div className="team-placeholder-photo">
          {" "}
          <img
            src={Alex}
            alt="Equipe Atual Síndico"
            className="team-photo"
          />{" "}
        </div>
        <div className="team-content">
          <h2>Conheça quem cuida do seu condomínio</h2>
          <p>
            Nossa equipe combina anos de experiência com uma paixão por gestão
            eficiente e transparente. Estamos sempre prontos para atender você.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Team;
