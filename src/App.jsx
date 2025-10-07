import React, { useState, useEffect } from 'react';
import TablaLibros from './TablaLibros';
import FormularioLibro from './FormularioLibro';
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [libros, setLibros] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);

  useEffect(() => {
    fetch('http://localhost:8080/api/books')
      .then(res => res.json())
      .then(data => setLibros(data))
      .catch(console.error);
  }, []);

  const agregarLibro = (nuevoLibro) => {
    setLibros([...libros, { id: libros.length + 1, ...nuevoLibro }]);
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Mi Biblioteca</h1>
        <button
          type="button"
          className="btn btn-dark"
          onClick={() => setMostrarModal(true)}
        >
          + Agregar libro
        </button>
      </div>

      <TablaLibros libros={libros} />

      {/* Modal */}
      {mostrarModal && (
        <div className="modal show fade d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Agregar nuevo libro</h5>
                <button type="button" className="btn-close" onClick={() => setMostrarModal(false)}></button>
              </div>
              <div className="modal-body">
                <FormularioLibro onAgregar={agregarLibro} onCerrar={() => setMostrarModal(false)} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
