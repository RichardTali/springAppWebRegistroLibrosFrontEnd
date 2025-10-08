import React, { useState } from "react";

function FormularioLibro({ onAgregar, onCerrar }) {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [link, setLink] = useState("");
  const [estado, setEstado] = useState("");
  const [imagen, setImagen] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAgregar({
      title: titulo,
      author: autor,
      link: link,
      statu: estado,
      imageUrl: imagen,
    });
    setTitulo("");
    setAutor("");
    setLink("");
    setEstado("");
    setImagen("");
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
      <div className="mb-3">
        <label className="form-label">Link</label>
        <input
          type="text"
          className="form-control"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Estado</label>
        <select
          className="form-select"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          required
        >
          <option value="">Seleccione un estado...</option>
          <option value="Leído">Leído</option>
          <option value="Quiero comprar">Quiero comprar</option>
          <option value="Falta por leer">Falta por leer</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Imagen</label>

        

        {/* Campo para subir un archivo */}
        <input
          type="file"
          accept="image/*"
          className="form-control"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              // Crea una URL temporal del archivo para previsualizarlo
              const imageURL = URL.createObjectURL(file);
              setImagen(imageURL);
            }
          }}
        />

        {/* Vista previa de la imagen */}
        {imagen && (
          <div className="mt-3 text-center">
            <img
              src={imagen}
              alt="Vista previa"
              style={{
                maxWidth: "50%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "8px",
                boxShadow: "0 0 5px rgba(0,0,0,0.2)",
              }}
            />
          </div>
        )}
      </div>

      <button type="submit" className="btn btn-primary">
        Guardar
      </button>
    </form>
  );
}

export default FormularioLibro;
