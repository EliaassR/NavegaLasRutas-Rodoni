import Item from "../Item/Item";

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "1.5rem",
};

const ItemList = ({ products }) => {
  return (
    <div style={grid}>
      {products.map(prod => (
        <Item key={prod.id} product={prod} />
      ))}
    </div>
  );
};

export default ItemList;
