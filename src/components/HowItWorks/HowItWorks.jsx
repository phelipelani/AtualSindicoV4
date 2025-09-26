import React from 'react';
import { motion } from 'framer-motion';
import './HowItWorks.css';

const HowItWorks = () => {
  const workItems = [
    {
      icon: '✅',
      title: 'Diagnóstico Completo',
      description: 'Análise detalhada da situação atual do condomínio e identificação de melhorias.',
    },
    {
      icon: '🛡️',
      title: 'Implementação Estratégica',
      description: 'Aplicação de metodologias testadas com foco em eficiência e transparência.',
    },
    {
      icon: '🎗️',
      title: 'Resultados Mensuráveis',
      description: 'Relatórios detalhados e acompanhamento contínuo dos indicadores de performance.',
    },
  ];

  // Animação para o container dos cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Atraso entre a animação de cada card
      },
    },
  };

  // Animação para cada card individual
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    },
  };

  return (
    <section className="how-section" id="como-trabalhamos">
      <div className="how-title-container">
        <h2>Como <span className="text-green">Trabalhamos</span></h2>
        <p>Metodologia comprovada para entregar resultados excepcionais</p>
      </div>
      <motion.div
        className="how-cards-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }} // A animação começa quando 50% do elemento está visível
      >
        {workItems.map((item, index) => (
          <motion.div className="how-card" key={index} variants={itemVariants}>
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