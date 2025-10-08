import React from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';


const getBadgeClass = (estado) => {
  switch (estado) {
    case "Leído":
      return "bg-success text-light"; // Verde
    case "Falta por leer":
      return "bg-warning text-dark"; // Amarillo (ámbar)
    case "Quiero comprar":
      return "bg-info text-primary"; // Celeste + letra azul
    default:
      return "bg-secondary text-light"; // Gris por defecto
  }
};

function CardsLibros({ libros }) {
  return (
    <div className="container mt-4">
      <div className="row">
        {libros.map((libro) => (
          <div key={libro.id} className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm">
              {/* Contenido */}
              <div className="card-body">
                <h5 className="card-title">{libro.title}</h5>
                <p className="card-text">{libro.author}</p>
              </div>

              {/* Imagen del libro */}
              {libro.imageUrl ? (
                <div
                  className="d-flex justify-content-center align-items-center"
                  style={{ height: "250px" }}
                >
                  <img
                    src={libro.imageUrl}
                    alt={libro.title}
                    style={{
                      maxHeight: "100%",
                      maxWidth: "170px",
                      objectFit: "cover",
                      borderRadius: "4px",
                    }}
                  />
                </div>
              ) : (
                <div
                  className="d-flex align-items-center justify-content-center bg-light text-muted"
                  style={{ height: "250px" }}
                >
                  Sin imagen
                </div>
              )}

              <div className="text-start mt-4 ms-3">
                <span
                  className={`badge ${getBadgeClass(libro.statu)}`}
                  style={{ fontSize: "0.9rem", padding: "0.4em 0.6em" }}
                >
                  {libro.statu || "N/A"}
                </span>
              </div>

              <br />
              {libro.link && (
                <a
                  href={libro.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light"
                >
                  <i className="bi bi-link-45deg"></i> View on amazon
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardsLibros;
