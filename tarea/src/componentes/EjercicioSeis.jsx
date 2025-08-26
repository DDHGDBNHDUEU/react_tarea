function EjercicioSeis() {
    const nombres = ["Sasuke","Sakura","Naruto","Hinata","Shikamaru","Temari"];

    return (
        <>
        <div>
         <h2>Lista de nombres</h2>
        <ul>
        {nombres.map((nombre, i) => (
          <li key={i}>{nombre}</li>
        ))}
        </ul>
        </div>
        </>
    );
}

export default EjercicioSeis