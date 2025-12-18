import axios from "axios";
import { Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function Home() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  // ✅ FETCH PRODUCTS
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/add-product">
        <button>Add New Product</button>
      </Link>

      <h1>Products</h1>

      {products.map((p) => (
        <div
          key={p._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "15px",
            width: "200px",
          }}
        >
          {/* ✅ IMAGE FIX */}
          <img
            src={
              p.image && p.image.includes("unsplash.com/photos")
                ? `https://source.unsplash.com/300x300/?${p.name}`
                : p.image || "https://via.placeholder.com/300"
            }
            alt={p.name}
            width="180"
            height="180"
            style={{ objectFit: "cover" }}
          />

          <h3>{p.name}</h3>
          <p>₹{p.price}</p>

          <button onClick={() => addToCart(p)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
