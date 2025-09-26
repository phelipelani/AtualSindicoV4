import React, { useState } from 'react';
import './Header.css';

// 1. O componente agora recebe a propriedade 'onComecarAgoraClick'
const Header = ({ onComecarAgoraClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header-container">
      <div className="logo-container">
        <span className="logo-text">Atual Síndico Profissional</span>
      </div>

      <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <ul>
          <li><a href="#como-trabalhamos">Como Trabalhamos</a></li>
          <li><a href="#casos-sucesso">Casos de Sucesso</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>

      <div className="header-actions">
        {/* 2. Adicionamos o evento onClick ao botão */}
        <button className="btn-primary" onClick={onComecarAgoraClick}>
          Começar Agora
        </button>
        <button className="hamburger" onClick={toggleMenu}>
          &#9776;
        </button>
      </div>
    </header>
  );
};

export default Header;