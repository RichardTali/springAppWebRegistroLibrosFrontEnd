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
          </tr>
        </thead>
        <tbody>
          {libros?.map((libro) => (
            <tr key={libro.id}>
              <td>{libro.id}</td>
              <td>{libro.title}</td>
              <td>{libro.author}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaLibros;
