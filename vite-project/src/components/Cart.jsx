import React from 'react';

const Cart = ({ cartItems, updateQuantity, removeFromCart }) => {
  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h2>Cart</h2>
        <p className="empty">Your cart is empty.</p>
      </div>
    );
  }

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="cart-container">
      <h2>Cart ({totalItems})</h2>
      <div className="cart-list">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <div>
              <h4>{item.title}</h4>
              <p>${item.price}</p>
            </div>
            <div className="cart-controls">
              <button onClick={() => updateQuantity(item.id, -1)}>-</button>
              <span>{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, 1)} 
                disabled={item.quantity >= item.stock}
              >
                +
              </button>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>x</button>
            </div>
          </div>
        ))}
      </div>
      <hr />
      <h3>Total: ${totalPrice.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;