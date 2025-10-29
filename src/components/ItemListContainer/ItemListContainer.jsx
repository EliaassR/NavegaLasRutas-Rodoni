import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../../data/products";
import ItemList from "../ItemList/ItemList";

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const { category } = useParams();

  useEffect(() => {
    let isMounted = true;
    getProducts().then(data => {
      if (!isMounted) return;
      if (category) {
        setProducts(data.filter(p => p.category === category));
      } else {
        setProducts(data);
      }
    });
    return () => { isMounted = false; };
  }, [category]);

  return (
    <section style={{ padding: "3rem", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ fontSize: "2rem", color: "#333", textAlign: "center" }}>{greeting}</h2>
      <p style={{ color: "#555", textAlign: "center", marginBottom: "2rem" }}>
        Explora nuestras figuras 3D únicas y personalizadas.
      </p>
      <ItemList products={products} />
    </section>
  );
};

export default ItemListContainer;
