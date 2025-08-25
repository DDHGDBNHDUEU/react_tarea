import React from "react";
import { useState } from 'react'

function EjercicioDos() {
    const [texto, setTexto] = useState("")
    const [mostrar, setMostrar] = useState("")

    return (
        <>
        <div>
        <input 
        placeholder="Escribe algo"
        type="text" 
        value={texto}
        onChange={(e)=> setTexto(e.target.value)}
        />

        <button onClick={() => setMostrar(texto) }>
        <p>Mostrar texto</p>
        </button>

        <p>{mostrar}</p>
        </div>
        </>
    );
}

export default EjercicioDos