import { NavLink } from "react-router-dom";
import ShoppingHeader from "./ShoppingHeader";

const ShoppingCart = ({ cartItems, removeFromCart }) => {
  console.log("cartItemscartItemscartItemscartItems", cartItems);


  return (
    <div>
      <ShoppingHeader />
      {cartItems.length === 0 ? (
        <p>Your cart is currently empty.</p>
      ) : (
        <div>
          <h2>Your Cart Items:</h2>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item-container">
                <img src={item.image} alt={item.title} />

                <div className="cart-item-details">
                  <p>{item.title}</p>
                  <p>Quantity: {item.qty}</p>
                  <p>Price: ${item.price}</p>
                  <p><strong>Total: ${(item.price * item.qty).toFixed(2)}</strong></p>
                </div>

                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </li>
            ))}
            <span> <strong>Total Bill: ${cartItems
              .reduce((account, item) => account + item.price * item.qty, 0)
              .toFixed(2)}</strong>
            </span>
          </ul>
        </div>
      )}
      <NavLink to="/">Continue Shopping</NavLink>
    </div>
  );
};

export default ShoppingCart;
