import React, { useState } from 'react';

function FormularioLibro({ onAgregar, onCerrar }) {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAgregar({ title: titulo, author: autor });
    setTitulo('');
    setAutor('');
    onCerrar(); // Cierra el modal
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Título</label>
        <input
          type="text"
          className="form-control"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Autor</label>
        <input
          type="text"
          className="form-control"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">Guardar</button>
    </form>
  );
}

export default FormularioLibro;
