import { useState } from "react";

function EjercicioNueve() {
    const frutas = ["Banana","Manzana","Uva","Mandarina","Naranja","Frutilla","Anana","Mango","Durazno"];
    const [texto, setTexto] = useState ("");
    const frutasFiltradas = frutas.filter(fruta =>
        fruta.toLowerCase().includes(texto.toLowerCase())
    );

    return (
        <>
        <div>
        <input
        type="text"
        placeholder="Escribe que fruta buscas"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        />

        <ul>
        {frutasFiltradas.map((fruta, i) => (
          <li key={i}>{fruta}</li>
        ))}
        </ul>
        </div>
        </>
    );
}

export default EjercicioNueve