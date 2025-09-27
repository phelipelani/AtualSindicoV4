import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaCheck } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-about">
          <h4>Atual Síndico Profissional</h4>
          <p>Mais de 20 anos transformando a gestão de condomínios com inovação, transparência e resultados comprovados.</p>
        </div>
        <div className="footer-contact">
          <h4>Contato Rápido</h4>
          <ul>
            <li><FaPhone /><a href="tel:1238838005">(12) 3883-8005</a></li>
            <li><FaEnvelope /><a href="mailto:contato@atualsindico.com.br">contato@atualsindico.com.br</a></li>
            <li><FaMapMarkerAlt /><span>Caraguatatuba, SP</span></li>
          </ul>
        </div>
        <div className="footer-specialties">
          <h4>Especialidades</h4>
          <ul>
            <li><FaCheck /><span>Gestão Administrativa</span></li>
            <li><FaCheck /><span>Controle Financeiro</span></li>
            <li><FaCheck /><span>Assessoria Jurídica</span></li>
            <li><FaCheck /><span>Consultoria Especializada</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Atual Síndico Profissional. Todos os direitos reservados. | <Link to="/termos">Termos de Serviço</Link></p>
      </div>
    </footer>
  );
};

export default Footer;