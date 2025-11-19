
import React, { useContext, useState } from "react";
import "./CartItems.css";
import { ShopContext } from "../../Context/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);


  const handlePlaceOrder = async () => {
    const userEmail = localStorage.getItem("userEmail"); // store user email after login
    const totalAmount = getTotalCartAmount();



  const cartArray = Object.entries(cartItems)
    .filter(([id, qty]) => qty > 0)
    .map(([id, qty]) => {
      const product = all_product.find((p) => p.id === Number(id));
      return {
        id: Number(id),
        name: product?.name || "Unknown",
        qty,
        price: product?.new_price || 0,
      };
    });


 if (!userEmail) {
    alert("⚠️ Please log in before placing an order!");
    return;
  }


     try {
      const res = await fetch("http://localhost:4000/placeorder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("auth-token"),
        },
        body: JSON.stringify({
          email: userEmail,
           cartItems: cartArray, // send formatted array
          // cartItems: cartItems,
          totalAmount,
        }),
      });

       const data = await res.json();
       console.log("Order data before sending:", { userEmail, cartItems, totalAmount });


      if (data.success) {
        alert("✅ Your order has been placed successfully!");
        window.location.reload(); //refresh to clear cart
      } else {
        alert("❌ Failed to place order. Try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while placing order.");
    }
  };


  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

     {all_product.map((e) => {
  if (cartItems[e.id] > 0) {
    return (
      <React.Fragment key={e.id}>
        {/* Desktop Table Row */}
        <div className="cartitems-format">
          <img src={e.image} alt={e.name} className="carticon-product-icon" />
          <p>{e.name}</p>
          <p>${e.new_price}</p>
          <p>{cartItems[e.id]}</p>
          <p>${e.new_price * cartItems[e.id]}</p>
          <img
            src={remove_icon}
            alt="remove"
            className="cartitems-remove-icon"
            onClick={() => removeFromCart(e.id)}
          />
        </div>

        {/* Mobile Card Layout */}
        <CartItemCard item={e} qty={cartItems[e.id]} removeFromCart={removeFromCart} />
      </React.Fragment>
    );
  }
  return null;
})}


      {/* Totals section */}
      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <h4>Total</h4>
              <h4>${getTotalCartAmount()}</h4>
            </div>
          </div>
          
          
        <button
          className="cartitems-checkout-btn"
          onClick={handlePlaceOrder 
            
          }
        >
          Place Order (Cash on Delivery)
        </button>



        </div>

        {/* <div className="cartitems-promocode">
          <p>If you have a promo code, Enter it here</p>
          <div className="cartitems-promobox">
            <input type="text" placeholder="promo code" />
            <button>Submit</button>
          </div>
        </div> */}
      </div>
    </div>
  );
};

// Single card component
const CartItemCard = ({ item, qty, removeFromCart }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="cartitem-card">
      <div className="cartitem-top">
        <div className="cartitem-left">
          <img src={item.image} alt={item.name} className="cartitem-img" />
          <p className="cartitem-title">{item.name}</p>
        </div>
        <button
          className="cartitem-dropdown"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? "Hide details ▲" : "Show details ▼"}
        </button>
      </div>

      {showDetails && (
        <div className="cartitem-details">
          <p><strong>Price:</strong> ${item.new_price}</p>
          <p><strong>Quantity:</strong> {qty}</p>
          <p><strong>Total:</strong> ${item.new_price * qty}</p>
          <img
            src={remove_icon}
            alt="remove"
            className="cartitems-remove-icon"
            onClick={() => removeFromCart(item.id)}
          />
        </div>
      )}
    </div>
  );
};

export default CartItems;

