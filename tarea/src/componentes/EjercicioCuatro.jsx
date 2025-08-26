import { useState } from "react";

const opcionesDeColor = [
  { nombre: "Amarillo", valor: "#fbff00ff" },
  { nombre: "Naranja", valor: "#f88400ff" },
  { nombre: "Rojo", valor: "#F44336" },
  { nombre: "Violeta", valor: "#AB47BC" },
  { nombre: "Azul", valor: "#1E88E5" },
  { nombre: "Celeste", valor: "#99f3ffff" },
  { nombre: "Verde", valor: "#66BB6A" },
];

function EjercicioCuatro() {
  const [color, seleccionarColor] = useState(opcionesDeColor[0].valor);

  const cambiarColor = (evento) => {
    seleccionarColor(evento.target.value);
  };

  return (
    <div style={{ backgroundColor: color, padding: "20px", borderRadius: "10px" }}>
      <h2>Selecciona un color</h2>
      <select value={color} onChange={cambiarColor}>
        {opcionesDeColor.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.nombre}
          </option>
        ))}
      </select>
      <p style={{ marginTop: "10px" }}>Color actual: {color}</p>
    </div>
  );
}

export default EjercicioCuatro;
