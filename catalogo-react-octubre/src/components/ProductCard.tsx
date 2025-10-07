import React, { useState } from "react";

interface Reseña {
  usuario: string;
  texto: string;
  fecha: string;
}

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  reseñas: Reseña[];
}

function ProductCard({ producto }: { producto: Producto }) {
  const [agregado, setAgregado] = useState(false);
  const [mostrarReseñas, setMostrarReseñas] = useState(false);

  return (
    <div>
      <img
        src={producto.imagen}
        alt={producto.nombre}
        width={200}
        height={200}
      />
      <h2>{producto.nombre}</h2>
      <p>{producto.descripcion}</p>
      <p>Precio: ${producto.precio.toFixed(2)}</p>

      <button onClick={() => setAgregado(true)} disabled={agregado}>
        {agregado ? "Agregado ✅" : "Agregar al Carrito"}
      </button>

      <button onClick={() => setMostrarReseñas(!mostrarReseñas)}>
        {mostrarReseñas ? "Ocultar reseñas ▲" : "Mostrar reseñas ▼"}
      </button>

      {mostrarReseñas && (
        <div>
          {producto.reseñas.length > 0 ? (
            producto.reseñas.map((r, i) => (
              <div key={i}>
                <p><strong>{r.usuario}</strong></p>
                <p>{r.texto}</p>
                <p>{r.fecha}</p>
                <hr />
              </div>
            ))
          ) : (
            <p>Sin reseñas.</p>
          )}
        </div>
      )}

      <hr />
    </div>
  );
}
export default ProductCard;