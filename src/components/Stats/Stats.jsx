import React, { useEffect, useRef } from "react";
import { motion, useInView, useSpring } from "framer-motion";
import './Stats.css';
// --- INÍCIO DA ALTERAÇÃO ---
// Importando ícones específicos
import { FaCalendarAlt, FaBuilding, FaHome, FaSmileBeam } from 'react-icons/fa'; 
// --- FIM DA ALTERAÇÃO ---

// Componente auxiliar para animar um único número (sem alterações aqui)
function AnimatedNumber({ value }) {
  const ref = useRef(null);
  const spring = useSpring(0, { duration: 2500, bounce: 0 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [spring, isInView, value]);

  useEffect(() => {
    spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.round(latest).toLocaleString();
      }
    });
  }, [spring]);

  return <span ref={ref}>0</span>;
}

const Stats = () => {
  const statsData = [
    { 
      value: 20, 
      label: "Anos no Mercado", 
      suffix: "+", 
      icon: <FaCalendarAlt /> // Ícone de calendário para "Anos no Mercado"
    },
    { 
      value: 30, 
      label: "Condomínios", 
      suffix: "+", 
      icon: <FaBuilding /> // Ícone de prédio para "Condomínios"
    },
    { 
      value: 600, 
      label: "Unidades Gerenciadas", 
      suffix: "+", 
      icon: <FaHome /> // Ícone de casa para "Unidades Gerenciadas"
    },
    { 
      value: 99, 
      label: "Satisfação", 
      suffix: "%", 
      icon: <FaSmileBeam /> // Ícone de sorriso para "Satisfação"
    }
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        {statsData.map((stat, index) => (
          <motion.div
            className="stat-item"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="stat-icon">
              {stat.icon} {/* Usando o ícone dinamicamente aqui */}
            </div>
            <h2 className="stat-number">
              <AnimatedNumber value={stat.value} />
              {stat.suffix}
            </h2>
            <p className="stat-label">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;