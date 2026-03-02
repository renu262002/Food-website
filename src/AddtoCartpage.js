import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useLocation } from "react-router";
import { Button, message } from "antd";

const AddToCartPage = () => {
  const location = useLocation();
  const initialCart = useMemo(() => location.state || [], [location.state]);
  const [cart, setCart] = useState(initialCart);
  const [orderPlaced, setOrderPlaced] = useState(false); 

  const userId = localStorage.getItem("id");

 
  const buyNow = async () => {
    if (!userId) {
      message.error("User not logged in");
      return;
    }

    try {
      await axios.post("http://localhost:8000/orderdetails/place", { userId });
      message.success("Order confirmed!");
      setCart([]); 
      setOrderPlaced(true); 
    } catch (err) {
      console.error(err);
      message.error("Error placing order");
    }
  };

  useEffect(() => {
    const fetchCart = async () => {
      if (!userId) return;
      try {
        const response = await axios.get(
          `http://localhost:8000/cartdetails/users/${userId}`
        );
        setCart(response.data.data || []);
      } catch (err) {
        console.error("Error fetching cart:", err);
      }
    };

    if (!initialCart.length) fetchCart();
  }, [userId, initialCart]);


  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await axios.put("http://localhost:8000/cartdetails/update", {
        userId,
        productId,
        quantity: newQuantity,
      });

      setCart((prev) =>
        prev.map((item) =>
          item.productId._id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    } catch (err) {
      console.error("Error updating quantity:", err);
    }
  };

  const removeItem = async (productId) => {
    try {
      await axios.delete("http://localhost:8000/cartdetails/remove", {
        data: { userId, productId },
      });

      setCart((prev) => prev.filter((item) => item.productId._id !== productId));
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = Number(
        item.productId?.productprice?.replace(/[^0-9.]/g, "") || 0
      );
      return total + price * item.quantity;
    }, 0);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

   
      {orderPlaced && (
        <p style={{ color: "green", fontWeight: "bold" }}>
          🎉 Your order has been placed successfully!
        </p>
      )}

      {cart.length === 0 && !orderPlaced ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item) => (
          <div
            key={item._id}
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid #ccc",
              margin: "10px 0",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <img
              src={item.productId.productimage}
              alt={item.productId.productname}
              width="100"
              height="100"
              style={{ borderRadius: "8px", marginRight: "20px" }}
            />
            <div style={{ flex: 1 }}>
              <h4>{item.productId.productname}</h4>
              <p>Price: ₹{item.productId.productprice}</p>
              <div>
                <button
                  onClick={() =>
                    updateQuantity(item.productId._id, item.quantity - 1)
                  }
                >
                  -
                </button>
                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                <button
                  onClick={() =>
                    updateQuantity(item.productId._id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeItem(item.productId._id)}
                style={{ marginTop: "10px", color: "red" }}
              >
                Remove
              </button>
            </div>
            <p style={{ fontWeight: "bold" }}>
              Total: ₹
              {(
                Number(item.productId.productprice.replace(/[^0-9.]/g, "")) *
                item.quantity
              ).toFixed(2)}
            </p>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <>
          <h3>Grand Total: ₹{getTotal().toFixed(2)}</h3>

          
          <Button
            style={{ backgroundColor: "blue", color: "white" }}
            onClick={buyNow}
          >
            Buy Now
          </Button>
        </>
      )}
    </div>
  );
};

export default AddToCartPage;
