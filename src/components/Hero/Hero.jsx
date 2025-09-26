import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

// O componente agora recebe a propriedade 'onSolicitarPropostaClick'
const Hero = ({ onSolicitarPropostaClick }) => {
  return (
    <section className="hero-section">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="hero-badge">⭐ Líder em administração predial</span>
        <h1>
          Seu condomínio <span className="text-green">bem</span> <span className="text-blue">administrado</span>
        </h1>
        <p className="hero-description">
          Transformamos a gestão do seu condomínio com tecnologia, transparência e a experiência de mais de 20 anos no mercado.
        </p>
        <div className="hero-buttons">
          {/* O evento onClick agora chama a função recebida pela propriedade */}
          <button className="btn btn-solicitar" onClick={onSolicitarPropostaClick}>
            Solicitar Proposta
          </button>
          <button className="btn btn-cases">Ver Cases de Sucesso</button>
        </div>
      </motion.div>

      <motion.div
        className="hero-image-placeholder"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="image-icon">🏢</div>
        <span>Seu Logo Aqui</span>
        <p>Imagem do prédio/equipe</p>
      </motion.div>
    </section>
  );
};

export default Hero;