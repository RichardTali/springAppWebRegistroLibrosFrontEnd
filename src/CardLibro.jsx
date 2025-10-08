import React from "react";

function CardsLibros({ libros }) {
  return (
    <div className="container mt-4">
      <div className="row">
        {libros.map((libro) => (
          <div key={libro.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              {/* Contenido */}
              <div className="card-body">
                <h5 className="card-title">{libro.title}</h5>
                <p className="card-text">{libro.author}</p>
              </div>

              {/* Imagen del libro */}
              {libro.imageUrl ? (
                <img
                  src={libro.imageUrl}
                  className="card-img-top"
                  alt={libro.title}
                  style={{ height: "250px", objectFit: "cover" }}
                />
              ) : (
                <div
                  className="card-img-top d-flex align-items-center justify-content-center bg-light text-muted"
                  style={{ height: "250px" }}
                >
                  Sin imagen
                </div>
              )}
              <div className="card-footer text-muted text-center">
                {libro.statu || "N/A"}
              </div>

              {/* Pie de tarjeta */}

              {libro.link && (
                <a
                  href={libro.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light"
                >
                  View on amazon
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
