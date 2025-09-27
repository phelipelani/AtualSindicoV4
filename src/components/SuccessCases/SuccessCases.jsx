import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import "./SuccessCases.css";

const SuccessCases = () => {
  // Agora com 8 depoimentos personalizados
  const testimonialsData = [
    {
      quote:
        "A transparência que a Atual trouxe para as finanças e a rapidez na resolução de problemas é algo que nunca tivemos antes. Recomendo fortemente!",
      name: "Carlos Andrade",
      role: "Morador",
      stars: 5,
    },
    {
      quote:
        "Desde que a nova administração assumiu, sinto o condomínio mais organizado. A comunicação direta com a Atual melhorou 100% nosso dia a dia.",
      name: "Juliana Martins",
      role: "Moradora",
      stars: 5,
    },
    {
      quote:
        "Tínhamos um problema com inadimplência. A nova política de cobrança implementada por eles (Atual Síndico Profissional) foi essencial para colocar as contas em dia.",
      name: "Roberto Viera",
      role: "Conselheiro Fiscal",
      stars: 5,
    },
    {
      quote:
        "A equipe toda é fantástica. A Atual Síndico não só administram, mas propõem melhorias que realmente valorizam nosso patrimônio.",
      name: "Fernanda Lima",
      role: "Conselheira Fiscal",
      stars: 5,
    },
    {
      quote:
        "A gestão de fornecedores e a negociação de contratos feita pela Atual. resultou em uma economia de quase 15% nas despesas mensais. Impressionante!",
      name: "Marcos Ferreira",
      role: "Proprietário",
      stars: 5,
    },
    {
      quote:
        "Tive um problema de infiltração e o nosso síndico profissional resolveu tudo em 48 horas, coordenando os reparos de forma ágil. O suporte ao morador é excelente.",
      name: "Beatriz Souza",
      role: "Moradora do Bloco B",
      stars: 5,
    },
    {
      quote:
        "O trabalho preventivo e de manutenção que a Atual Síndico implementou evitou muitos gastos inesperados. Um síndico profissional faz toda a diferença.",
      name: "Ricardo Mendes",
      role: "Ex-síndico",
      stars: 5,
    },
    {
      quote:
        "Finalmente temos uma gestão que ouve os moradores. As assembleias se tornaram produtivas e as decisões são tomadas com clareza. Parabéns a toda a equipe.",
      name: "Lúcia Pereira",
      role: "Conselheira",
      stars: 5,
    },
  ];

  // Duplicamos os depoimentos para criar o efeito de loop infinito
  const duplicatedTestimonials = [...testimonialsData, ...testimonialsData];

  return (
    <section className="cases-section" id="casos-sucesso">
      <div className="cases-title-container">
        <h2>Resultados que Falam por Si</h2>
        <p>
          Veja o que nossos clientes dizem sobre a parceria com a Atual Síndico
          Profissional.
        </p>
      </div>

      <div className="carousel-container">
        <div className="carousel-track">
          {duplicatedTestimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              <div className="stars-container">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="quote">"{testimonial.quote}"</p>
              <div className="author-info">
                <p className="author-name">{testimonial.name}</p>
                <p className="author-role">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessCases;
