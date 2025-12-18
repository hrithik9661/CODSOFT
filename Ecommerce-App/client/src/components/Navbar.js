import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#222",
        padding: "15px",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h2>🛒 MyStore</h2>

      <div>
        <Link to="/" style={{ color: "#fff", marginRight: "15px" }}>
          Home
        </Link>
        <Link to="/add-product" style={{ color: "#fff", marginRight: "15px" }}>
          Add Product
        </Link>
        <Link to="/cart" style={{ color: "#fff" }}>
          Cart
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
