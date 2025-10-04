import React, { useState, useEffect } from 'react';
import TablaLibros from './TablaLibros';
// import FormularioLibro from './FormularioLibro';

function App() {
  const [libros, setLibros] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/books')
      .then(res => res.json())
      .then(data => setLibros(data))
      .catch(console.error);
  }, []);

  const agregarLibro = (nuevoLibro) => {
    setLibros([...libros, nuevoLibro]);
  };

  return (
    <div>
      <h1>Mi Biblioteca</h1>
      {/* <FormularioLibro onLibroCreado={agregarLibro} /> */}
      <TablaLibros libros={libros} />
    </div>
  );
}

export default App;
