import React from 'react';

function TablaLibros({ libros }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Título</th>
          <th>Autor</th>
        </tr>
      </thead>
      <tbody>
        {libros.map(libro => (
          <tr key={libro.id}>
            <td>{libro.id}</td>
            <td>{libro.title}</td>
            <td>{libro.author}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TablaLibros;
