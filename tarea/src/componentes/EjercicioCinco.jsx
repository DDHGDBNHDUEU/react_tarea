import { useState } from "react";

function EjercicioCinco() {
  const [texto, setTexto] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault(); 
    if (texto.trim() === "") {
      alert("Escribe algo antes de enviar");
    } else {
      alert(`El texto ingresado es: ${texto}`);
    }
  };

  return (
    <form onSubmit={manejarEnvio}>
      <input
        type="text"
        placeholder="Escribe una alerta"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button type="submit">Mostrar alerta</button>
    </form>
  );
}

export default EjercicioCinco;