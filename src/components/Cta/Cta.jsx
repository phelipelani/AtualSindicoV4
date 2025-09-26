import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import './Cta.css';

const Cta = () => {
  // --- INÍCIO DA ALTERAÇÃO ---

  // 1. Defina o número de telefone da sua empresa aqui (apenas números, com código do país e DDD)
  const phoneNumber = '5511999998888'; // Exemplo: 55 (Brasil) + 11 (DDD SP) + 999998888

  // 2. Defina uma mensagem padrão (opcional)
  const message = 'Olá! Gostaria de saber mais sobre a administração de condomínios.';

  // 3. O link é montado automaticamente
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  // --- FIM DA ALTERAÇÃO ---

  return (
    <section className="cta-section" id="contato">
      <motion.div
        className="cta-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2>Revolucione seu condomínio hoje mesmo</h2>
        <p>Junte-se aos mais de 20 condomínios que já transformaram sua gestão conosco</p>

        {/* O botão agora é uma tag <a> com o link do WhatsApp */}
        <a
          href={whatsappLink}
          className="cta-button"
          target="_blank" // Abre em uma nova aba
          rel="noopener noreferrer" // Boas práticas de segurança
        >
          <FaWhatsapp size={24} />
          Falar com Especialista Agora
        </a>
      </motion.div>
    </section>
  );
};

export default Cta;