import { useEffect, useState } from "react";
import ShoppingCart from "./ShoppingCart";
import ShoppingHeader from "./ShoppingHeader";
import { NavLink } from "react-router-dom";

const ShoppingHome = ({ cartItems, addToCart }) => {
  // States
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  console.log("cartItems", cartItems);

  // Fetch Products Function
  const productsApi = async () => {
    try {
      setLoading(true); // start loading before fetch
      const response = await fetch(`https://fakestoreapi.com/products`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error("Products not found");
      }
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // useEffect
  useEffect(() => {
    productsApi();
    setLoading(true);
  }, []);

 

  return (
    <div>
      <ShoppingHeader />
      <div className="shopping-home">
        <h1>Home Page</h1>
      </div>
      {loading ? (
        <p>⏳ Loading products...</p>
      ) : products.length > 0 ? (
        <div className="product-list">
          {products.map((product) => (
            <div key={product.id} className="product-item">
              <h2>{product.title}</h2>
              <p>Price: ${product.price}</p>
              <img src={product.image} alt={product.title} />
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      ) : (
        <p>No products available.</p>
      )}

      <p>Explore our wide range of products!</p>
      <NavLink to="/cart">Go to Cart</NavLink>
    </div>
  );
};

export default ShoppingHome;
