import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");
      setOrders(res.data.orders);
    } catch (error) {
      toast.error("Failed to load orders.");
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${id}`, {
        orderStatus: status,
      });

      toast.success("Order status updated successfully.");
      loadOrders();
    } catch (error) {
      toast.error("Failed to update order status.");
    }
  };

  const getBadge = (status) => {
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

      <h2 className="mb-4">📦 Order Management</h2>

      <table className="table table-bordered table-hover shadow">

        <thead className="table-dark">
          <tr>
            <th>Customer</th>
            <th>Phone</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Update Status</th>
            <th>Order Date</th>
          </tr>
        </thead>

        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center">
                No Orders Found
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order._id}>
                <td>{order.customerName}</td>

                <td>{order.phone}</td>

                <td>₹{order.totalAmount}</td>

                <td>{order.paymentMethod}</td>

                <td>
                  <span className={`badge ${getBadge(order.orderStatus)}`}>
                    {order.orderStatus}
                  </span>
                </td>

                <td>
                  <select
                    className="form-select"
                    value={order.orderStatus}
                    onChange={(e) =>
                      updateStatus(order._id, e.target.value)
                    }
                  >
                    <option>Pending</option>
                    <option>Accepted</option>
                    <option>Packed</option>
                    <option>Out For Delivery</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>

                <td>
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))
          )}
        </tbody>

      </table>

    </div>
  );
}

export default AdminOrders;