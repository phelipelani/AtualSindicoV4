// src/components/Hero/Hero.jsx

import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import logo from '../../assets/lg1.png'

const Hero = ({ onSolicitarPropostaClick }) => {
  return (
    // NOSSA IMPLEMENTAÇÃO: Adicionada a classe de fundo sutil
    <section className="hero-section section-bg">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="hero-badge">⭐ Líder em administração predial</span>
        <h1>
          Seu condomínio <span className="text-gradient">bem administrado</span>
        </h1>
        <p className="hero-description">
          Transformamos a gestão do seu condomínio com tecnologia, transparência e a experiência de mais de 20 anos no mercado.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-solicitar" onClick={onSolicitarPropostaClick}>
            Solicitar Proposta
          </button>
          {/* NOSSA IMPLEMENTAÇÃO: Adicionado href para rolar a página */}
          <a href="#casos-sucesso" className="btn btn-cases">Ver Cases de Sucesso</a>
        </div>
      </motion.div>

      <motion.div
        className="hero-image-placeholder"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="image-icon">
              <img 
          src={logo}
          alt="Logo Atual Síndico Profissional" 
          className="logo"
        />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;