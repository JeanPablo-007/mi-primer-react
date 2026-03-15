import { useState } from 'react';
import './App.css';

function App() {
  // 1. Aquí creamos nuestra "memoria" (el estado)
  const [contador, setContador] = useState(0);

  // 2. Esta función se ejecuta al hacer clic
  const manejarClic = () => {
    setContador(contador + 1);
  };

  return (
    <div>
      <h1>¡Hola desde mi primera App en React! 🚀</h1>
      
      {/* Las llaves {} nos permiten usar variables de JavaScript dentro del HTML */}
      <p>Has presionado el botón {contador} veces.</p>
      
      {/* 3. Nuestro botón interactivo */}
      <button onClick={manejarClic}>
        ¡Sumar un clic!
      </button>
    </div>
  )
}

export default App;