import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Admin() {
  const [vegetables, setVegetables] = useState([]);
  const [search, setSearch] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const loadVegetables = async () => {
    const res = await axios.get("http://localhost:5000/api/vegetables");
    setVegetables(res.data.vegetables);
  };

  useEffect(() => {
    loadVegetables();
  }, []);

  const deleteVegetable = async (id) => {
    if (!window.confirm("Delete this vegetable?")) return;

    await axios.delete(`http://localhost:5000/api/vegetables/${id}`);
    loadVegetables();
  };

  return (
    <div className="container mt-5">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>🥬 Admin Dashboard</h2>

        <div>
          <Link to="/admin/add" className="btn btn-success me-2">
            + Add Vegetable
          </Link>
          <Link
  to="/admin/orders"
  className="btn btn-primary me-2"
>
  📦 Orders
</Link>
<Link
  to="/admin/customers"
  className="btn btn-info me-2"
>
  👥 Customers
</Link>
<Link
  to="/admin/delivery-areas"
  className="btn btn-secondary me-2"
>
  📍 Delivery Areas
</Link>


          <button
            className="btn btn-danger"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="row mb-4">

        <div className="col-md-3">
          <div className="card bg-success text-white shadow">
            <div className="card-body text-center">
              <h5>Total Products</h5>
              <h2>{vegetables.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-primary text-white shadow">
            <div className="card-body text-center">
              <h5>Total Stock</h5>
              <h2>
                {vegetables.reduce((sum, veg) => sum + veg.stock, 0)} kg
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-warning shadow">
            <div className="card-body text-center">
              <h5>Low Stock</h5>
              <h2>
                {vegetables.filter((veg) => veg.stock < 20).length}
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-danger text-white shadow">
            <div className="card-body text-center">
              <h5>Available</h5>
              <h2>
                {vegetables.filter((veg) => veg.stock > 0).length}
              </h2>
            </div>
          </div>
        </div>

      </div>

      {/* Search */}
      <input
        type="text"
        className="form-control mb-3"
        placeholder="🔍 Search Vegetable..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th width="180">Action</th>
          </tr>
        </thead>

        <tbody>
          {vegetables
            .filter((veg) =>
              veg.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((veg) => (
              <tr key={veg._id}>
                <td>{veg.name}</td>

                <td>₹{veg.price}</td>

                <td>
                  {veg.stock < 20 ? (
                    <span className="badge bg-danger">
                      {veg.stock} kg
                    </span>
                  ) : (
                    <span className="badge bg-success">
                      {veg.stock} kg
                    </span>
                  )}
                </td>

                <td>
                  <Link
                    to={`/admin/edit/${veg._id}`}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteVegetable(veg._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

    </div>
  );
}

export default Admin;