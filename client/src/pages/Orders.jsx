import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Orders() {
  const [phone, setPhone] = useState("");
  const [orders, setOrders] = useState([]);

  const trackOrders = async () => {
    if (!phone) {
      toast.warning("Please enter your mobile number.");
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5000/api/orders/track/${phone}`
      );

      setOrders(res.data.orders);

      if (res.data.orders.length === 0) {
        toast.info("No orders found.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch orders.");
    }
  };

  const badgeColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-warning text-dark";
      case "Accepted":
        return "bg-primary";
      case "Packed":
        return "bg-info text-dark";
      case "Out For Delivery":
        return "bg-secondary";
      case "Delivered":
        return "bg-success";
      case "Cancelled":
        return "bg-danger";
      default:
        return "bg-dark";
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4">📦 Track Your Orders</h2>

      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Enter Mobile Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button
          className="btn btn-success"
          onClick={trackOrders}
        >
          Track Order
        </button>
      </div>

      {orders.map((order) => (
        <div
          className="card shadow mb-4"
          key={order._id}
        >
          <div className="card-body">

            <h5>{order.customerName}</h5>

            <p>
              <strong>Phone:</strong> {order.phone}
            </p>

            <p>
              <strong>Total Amount:</strong> ₹
              {order.totalAmount}
            </p>

            <p>
              <strong>Payment:</strong>{" "}
              {order.paymentMethod}
            </p>

            <p>
              <strong>Payment Status:</strong>{" "}
              {order.paymentStatus}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`badge ${badgeColor(
                  order.orderStatus
                )}`}
              >
                {order.orderStatus}
              </span>
            </p>

            <p>
              <strong>Order Date:</strong>{" "}
              {new Date(
                order.createdAt
              ).toLocaleString()}
            </p>

            <hr />

            <h6>Ordered Items</h6>

            <ul className="mb-0">
              {order.products.map((item, index) => (
                <li key={index}>
                  {item.name} - {item.quantity} kg × ₹
                  {item.price}
                </li>
              ))}
            </ul>

          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;