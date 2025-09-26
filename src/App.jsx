import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout Components
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Modal from './components/Modal/Modal';
import ProposalForm from './components/ProposalForm/ProposalForm';

// Pages
import Home from './pages/Home';
import Terms from './pages/Terms/Terms';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <BrowserRouter>
      {/* A função openModal agora é passada também para o Header */}
      <Header onComecarAgoraClick={openModal} />
      
      <main>
        <Routes>
          <Route path="/" element={<Home onSolicitarPropostaClick={openModal} />} />
          <Route path="/termos" element={<Terms />} />
        </Routes>
      </main>
      
      <Footer />

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <ProposalForm />
      </Modal>
    </BrowserRouter>
  );
}

export default App;