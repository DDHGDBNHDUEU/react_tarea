import React from "react";
import { useState } from 'react'

function EjercicioUno() {
    const [count, setCount] = useState(0)

    return (
        <>
        <div>
        <p>El contador esta en: {count}</p>
        <button onClick={() => setCount((count) => count + 1)}>
        <p>sumar uno al contador</p>
        </button>
        </div>
        </>
    );
}

export default EjercicioUno