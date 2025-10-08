import React from 'react';

function TablaLibros({ libros }) {
  return (
    <div className="container mt-4">
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Título</th>
            <th scope="col">Autor</th>
            <th scope="col">Link</th>
            <th scope="col">Estado</th>
            <th scope="col">Imagen</th>
          </tr>
        </thead>
        <tbody>
          {libros?.map((libro) => (
            <tr key={libro.id}>
              <td>{libro.id}</td>
              <td>{libro.title}</td>
              <td>{libro.author}</td>
              <td>{libro.link}</td>
              <td>{libro.statu}</td>
              <td>{libro.imageUrl}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaLibros;
