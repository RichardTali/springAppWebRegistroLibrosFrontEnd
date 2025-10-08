import React, { useState, useEffect } from "react";
import CardsLibros from "./CardLibro";

import FormularioLibro from "./FormularioLibro";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [libros, setLibros] = useState([]); //Listar libros
  const [mostrarModal, setMostrarModal] = useState(false); //Controla el modal

  useEffect(() => {
    fetch("http://localhost:8080/api/books")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error al cargar los libros");
        }
        return res.json();
      })
      .then((data) => setLibros(data))
      .catch((error) => {
        console.error("Error:", error);
        alert("No se pudieron cargar los libros desde el servidor.");
      });
  }, []);

  // 🔹 Función para agregar un nuevo libro (POST al backend)
  const agregarLibro = (nuevoLibro) => {
    fetch("http://localhost:8080/api/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nuevoLibro),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error al guardar el libro");
        }
        return res.json();
      })
      .then((libroGuardado) => {
        // Agrega el libro guardado al estado (lista actual)
        setLibros([...libros, libroGuardado]);
        setMostrarModal(false); // Cierra el modal
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Hubo un problema al guardar el libro.");
      });
  };

  const contarLibrosPorEstado = (estado) => {
    return libros.filter((libro) => libro.statu === estado).length;
  };

  const totalLibros = libros.length;
  const leidos = contarLibrosPorEstado("Leído");
  const quieroComprar = contarLibrosPorEstado("Quiero comprar");
  const faltaLeer = contarLibrosPorEstado("Falta por leer");

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center">
        <h1 className="mb-0">Mi Biblioteca</h1>

        <button
          type="button"
          className="btn btn-dark"
          onClick={() => setMostrarModal(true)}
        >
          + Agregar libro
        </button>
      </div>
      <p>
        Realiza un seguimiento de los libros que has leído y quieres comprar
      </p>

      <div className="row my-4 text-center">
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title">Total de libros</h5>
              <p className="card-text fs-4 fw-bold text-primary">
                {totalLibros}
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title">Leídos</h5>
              <p className="card-text fs-4 fw-bold text-success">{leidos}</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title">Quiero comprar</h5>
              <p className="card-text fs-4 fw-bold text-warning">
                {quieroComprar}
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title">Falta por leer</h5>
              <p className="card-text fs-4 fw-bold text-danger">{faltaLeer}</p>
            </div>
          </div>
        </div>
      </div>

      <CardsLibros libros={libros} />

      {/* Modal */}
      {mostrarModal && (
        <div
          className="modal show fade d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Agregar nuevo libro</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setMostrarModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <FormularioLibro
                  onAgregar={agregarLibro}
                  onCerrar={() => setMostrarModal(false)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
