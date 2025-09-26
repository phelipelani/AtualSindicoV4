import React, { useEffect, useRef } from "react";
import { motion, useInView, useSpring } from "framer-motion";
import './Stats.css';

// Componente auxiliar para animar um único número
function AnimatedNumber({ value }) {
  const ref = useRef(null);

  // Anima o número de 0 até o valor final
  const spring = useSpring(0, { duration: 2500, bounce: 0 });

  // Detecta quando o número está visível na tela
  const isInView = useInView(ref, { once: true }); // `once: true` faz a animação rodar só uma vez

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [spring, isInView, value]);

  // Atualiza o texto do elemento com o valor animado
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
    { value: 20, label: "Anos no Mercado", suffix: "+" },
    { value: 20, label: "Condomínios", suffix: "+" },
    { value: 500, label: "Unidades Gerenciadas", suffix: "+" },
    { value: 99, label: "Satisfação", suffix: "%" }
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        {statsData.map((stat, index) => (
          <motion.div
            className="stat-item"
            key={index}
            // Animação de entrada para cada card
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="stat-icon">
              {/* Você pode substituir por ícones reais de uma lib como react-icons */}
              🔢 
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