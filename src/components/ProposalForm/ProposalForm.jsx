import React, { useState } from 'react';
import './ProposalForm.css';

const ProposalForm = () => {
  const [formData, setFormData] = useState({
    unidades: '',
    endereco: '',
    valor: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Por enquanto, vamos apenas mostrar os dados no console
    // No futuro, aqui você enviaria os dados para um servidor/API
    console.log('Dados do Formulário:', formData);
    alert('Proposta enviada com sucesso! (Verifique o console para ver os dados)');
  };

  return (
    <form className="proposal-form" onSubmit={handleSubmit}>
      <h3>Solicitar uma Proposta</h3>
      <p>Preencha os dados abaixo e entraremos em contato.</p>
      
      <div className="form-group">
        <label htmlFor="unidades">Número de Unidades</label>
        <input
          type="number"
          id="unidades"
          name="unidades"
          value={formData.unidades}
          onChange={handleChange}
          placeholder="Ex: 50"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="endereco">Endereço do Condomínio</label>
        <input
          type="text"
          id="endereco"
          name="endereco"
          value={formData.endereco}
          onChange={handleChange}
          placeholder="Ex: Av. Paulista, 1000"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="valor">Valor Esperado (Taxa Mensal)</label>
        <input
          type="text" // Usamos text para facilitar a formatação de moeda
          id="valor"
          name="valor"
          value={formData.valor}
          onChange={handleChange}
          placeholder="Ex: R$ 2.500,00"
          required
        />
      </div>

      <button type="submit" className="submit-btn">Enviar Solicitação</button>
    </form>
  );
};

export default ProposalForm;