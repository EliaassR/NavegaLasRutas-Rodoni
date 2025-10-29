import { Link } from "react-router-dom";

const card = {
  background: "#2a2a2a",
  color: "#fff",
  borderRadius: "12px",
  padding: "1rem",
  boxShadow: "0 6px 16px rgba(0,0,0,.25)"
};

const Item = ({ product }) => {
  return (
    <article style={card}>
      <img src={product.img} alt={product.title} style={{ width: "100%", borderRadius: "8px" }} />
      <h3 style={{ margin: "12px 0 6px" }}>{product.title}</h3>
      <p style={{ opacity: .9, margin: 0 }}>${product.price}</p>
      <Link to={`/detail/${product.id}`} style={{ display: "inline-block", marginTop: 12, color: "#00e0b8" }}>
        Ver detalle
      </Link>
    </article>
  );
};

export default Item;
