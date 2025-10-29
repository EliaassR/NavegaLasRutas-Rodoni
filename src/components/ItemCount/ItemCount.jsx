import { useState } from "react";

const ItemCount = ({ stock = 10, initial = 1, onAdd }) => {
  const [count, setCount] = useState(initial);

  const inc = () => setCount(c => (c < stock ? c + 1 : c));
  const dec = () => setCount(c => (c > 1 ? c - 1 : c));

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 12 }}>
      <button onClick={dec}>-</button>
      <strong>{count}</strong>
      <button onClick={inc}>+</button>
      <button onClick={() => onAdd && onAdd(count)} style={{ marginLeft: 12 }}>
        Agregar al carrito
      </button>
    </div>
  );
};

export default ItemCount;
