import ItemCount from "../ItemCount/ItemCount";

const layout = {
  display: "grid",
  gap: "2rem",
  gridTemplateColumns: "1fr 1fr",
  alignItems: "start",
};

const ItemDetail = ({ product }) => {
  return (
    <section style={layout}>
      <img src={product.img} alt={product.title} style={{ width: "100%", borderRadius: 12 }} />
      <div>
        <h2 style={{ marginTop: 0 }}>{product.title}</h2>
        <p style={{ color: "#555" }}>{product.description}</p>
        <h3>${product.price}</h3>
        <ItemCount stock={10} initial={1} onAdd={(qty)=>console.log("Agregar al carrito:", qty)} />
      </div>
    </section>
  );
};

export default ItemDetail;
