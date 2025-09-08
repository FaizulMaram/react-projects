import { useState, useEffect } from "react";

const LoadMoreButton = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [disableButton, setDisableButton] = useState(false);

  async function fetchProducts() {
    try {
      setLoading(true);
      const response = await fetch(
        `https://dummyjson.com/products?limit=10&skip=${
          count === 0 ? 0 : count * 20
        }`
      );

      const result = await response.json();

      if (result && result.products && result.products.length) {
        setProducts((prevData) => [...prevData, ...result.products]);
        // disable if less than 20 products fetched (end of list)
        if (result.products.length < 20) {
          setDisableButton(true);
        }
      } else {
        setDisableButton(true);
      }

      setLoading(false);
    } catch (e) {
      console.log(e);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [count]);

  return (
    <div className="container">
      <div className="product-container">
        {products && products.length ? (
          products.map((product) => (
            <div className="product" key={product.id}>
              <h2>{product.title}</h2>
                <img src={product.thumbnail} alt={product.title} />
              <p>{product.description}</p>
            </div>
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>

      {loading && <p>Loading data... Please wait.</p>}

      <div className="load-more-button">
        <button
          onClick={() => setCount((prev) => prev + 1)}
          disabled={disableButton || loading}
        >
          {disableButton ? "No More Products" : "Load More"}
        </button>
      </div>
    </div>
  );
};

export default LoadMoreButton;
