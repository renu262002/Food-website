import React, { useEffect, useState } from "react";
import axios from "axios";

const OrderListPage = () => {
  const [orders, setOrders] = useState([]);
  const userId = localStorage.getItem("id");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/orderdetails/user/${userId}`);
        setOrders(res.data.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };
    fetchOrders();
  }, [userId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map(order => (
          <div key={order._id} style={{ marginBottom: "30px", border: "1px solid #ccc", borderRadius: "8px", padding: "10px" }}>
            <h4>Order ID: {order._id}</h4>
            <p>Status: {order.status}</p>
            <p>Order Time: {new Date(order.createdAt).toLocaleString()}</p>
            <div>
              {order.products.map(item => (
                <div key={item.productId._id} style={{ display: "flex", alignItems: "center", margin: "10px 0" }}>
                  <img src={item.productId.productimage} alt={item.productId.productname} width="80" height="80" style={{ borderRadius: "8px", marginRight: "15px" }} />
                  <div style={{ flex: 1 }}>
                    <p>{item.productId.productname}</p>
                    <p>Price: ₹{item.productId.productprice}</p>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                  <p style={{ fontWeight: "bold" }}>Total: ₹{(Number(item.productId.productprice.replace(/[^0-9.]/g, "")) * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <h4>Grand Total: ₹{order.products.reduce((total, item) => total + Number(item.productId.productprice.replace(/[^0-9.]/g, "")) * item.quantity, 0)}</h4>
          </div>
        ))
      )}
    </div>
  );
};

export default OrderListPage;
