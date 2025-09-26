import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Modal.css';

const Modal = ({ isOpen, onClose, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose} // Fecha o modal ao clicar no fundo
        >
          <motion.div
            className="modal-content"
            initial={{ y: "-50vh", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "50vh", opacity: 0 }}
            transition={{ type: "spring", stiffness: 120 }}
            onClick={(e) => e.stopPropagation()} // Impede de fechar ao clicar no conteúdo
          >
            <button className="close-button" onClick={onClose}>&times;</button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;