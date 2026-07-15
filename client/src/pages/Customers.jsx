import { useEffect, useState } from "react";
import axios from "axios";

function Customers() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    const res = await axios.get("http://localhost:5000/api/orders");
    setOrders(res.data.orders);
  };

  const customers = [];
  const phones = new Set();

  orders.forEach((order) => {
    if (!phones.has(order.phone)) {
      phones.add(order.phone);
      customers.push(order);
    }
  });

  return (
    <div className="container mt-5">
      <h2>👥 Customers</h2>

      <table className="table table-bordered table-striped mt-4">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>City</th>
            <th>Orders</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr key={customer._id}>
              <td>{customer.customerName}</td>
              <td>{customer.phone}</td>
              <td>{customer.city}</td>
              <td>
                {
                  orders.filter(
                    (o) => o.phone === customer.phone
                  ).length
                }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Customers;