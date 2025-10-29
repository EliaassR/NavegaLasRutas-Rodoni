import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../data/products";
import ItemDetail from "../ItemDetail/ItemDetail";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    let live = true;
    getProductById(id).then(data => { if (live) setProduct(data); });
    return () => { live = false; };
  }, [id]);

  if (!product) return <p style={{ padding: "2rem" }}>Cargando…</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <ItemDetail product={product} />
    </div>
  );
};

export default ItemDetailContainer;
