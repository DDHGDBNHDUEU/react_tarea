function EjercicioSiete() {
    const productos = [
        { item: "libreta", precio: "$150" },
        { item: "campera", precio: "$67" },
        { item: "celular", precio: "$970" },
        { item: "tasa", precio: "$72" },
        { item: "perfume", precio: "$120" },
        { item: "silla", precio: "$30" },
    ];

    return (
        <>
        <div>
         <h2>Lista de productos</h2>

        <ul>
        {productos.map((producto, i) => (
          <li key={i}>
            {producto.item} - {producto.precio}
          </li>
        ))}
      </ul>
        </div>
        </>
    );
}

export default EjercicioSiete