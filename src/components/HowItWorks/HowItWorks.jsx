// src/components/HowItWorks/HowItWorks.jsx

import React from 'react';
import { motion } from 'framer-motion';
// NOSSA IMPLEMENTAÇÃO: Importando ícones para profissionalizar
import { FaClipboardCheck, FaShieldAlt, FaChartLine } from 'react-icons/fa';
import './HowItWorks.css';

const HowItWorks = () => {
  const workItems = [
    {
      icon: <FaClipboardCheck />,
      title: 'Diagnóstico Completo',
      description: 'Análise detalhada da situação atual do condomínio e identificação de melhorias.',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Implementação Estratégica',
      description: 'Aplicação de metodologias testadas com foco em eficiência e transparência.',
    },
    {
      icon: <FaChartLine />,
      title: 'Resultados Mensuráveis',
      description: 'Relatórios detalhados e acompanhamento contínuo dos indicadores de performance.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  };

  return (
    // NOSSA IMPLEMENTAÇÃO: Adicionada a classe de fundo sutil
    <section className="how-section section-bg" id="como-trabalhamos">
      <div className="how-title-container">
        {/* NOSSA IMPLEMENTAÇÃO: Gradiente no título */}
        <h2>Como <span className="text-gradient">Trabalhamos</span></h2>
        <p>Metodologia comprovada para entregar resultados excepcionais</p>
      </div>
      <motion.div
        className="how-cards-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {workItems.map((item, index) => (
          <motion.div 
            className="how-card" 
            key={index} 
            variants={itemVariants}
            // NOSSA IMPLEMENTAÇÃO: Animação extra no hover
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="how-card-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default HowItWorks;