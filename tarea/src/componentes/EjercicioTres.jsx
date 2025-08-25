import React from "react";
import { useState } from 'react'

function EjercicioTres() {
    const [valor, setValor] = useState(0)

    return (
        <>
        <div>
        <input 
        type="number"  
        value={valor}
        onChange={(e)=>setValor(e.target.value)}  
        />
        <p>El valor es: {valor*2}</p>
        </div>
        </>
    );
}

export default EjercicioTres