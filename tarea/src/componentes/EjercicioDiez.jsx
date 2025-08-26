import { useState } from "react";

function EjercicioDiez() {
  const [precio, setPrecio] = useState([90,70,65,35,198]);
  const total = precio.reduce((acumulador, valorActual)=> acumulador + valorActual, 0);

  return (
    <>
    <div>
      <h2>Lista de precios</h2>
      <ul>
        {precio.map((precio, i) => (
          <li key={i}>${precio}</li>
        ))}
      </ul>
      <h3>Total: ${total}</h3>
    </div>
    </>
  );
}

export default EjercicioDiez;