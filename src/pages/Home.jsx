import React from "react";
import Hero from "../components/Hero/Hero";
import Stats from "../components/Stats/Stats";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import SuccessCases from "../components/SuccessCases/SuccessCases";
import Cta from "../components/Cta/Cta";
import Team from "../components/Team/Team"; // importe

// A função openModal será passada como propriedade para esta página
const Home = ({ onSolicitarPropostaClick }) => {
  return (
    <>
      <Hero onSolicitarPropostaClick={onSolicitarPropostaClick} />
      <Stats />
      <HowItWorks />
      <SuccessCases />
      <Team />
      <Cta />
    </>
  );
};

export default Home;
