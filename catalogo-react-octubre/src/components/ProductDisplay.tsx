import React from "react";
import productos from "../data/products.json";
import ProductCard from "./ProductCard";

function ProductDisplay() {
  return (
    <div>
      {productos.map((p) => (
        <ProductCard key={p.id} producto={p} />
      ))}
    </div>
  );
}
export default ProductDisplay;