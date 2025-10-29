const CartWidget = () => {
  return (
    <div style={{ position: "relative" }}>
      <span style={{ fontSize: "1.3rem" }}>🛒</span>
      <span style={{
        background: "#e63946", color: "white", borderRadius: "50%",
        padding: "0.2rem 0.5rem", fontSize: "0.8rem", position: "absolute",
        top: "-8px", right: "-10px"
      }}>3</span>
    </div>
  );
};

export default CartWidget;
