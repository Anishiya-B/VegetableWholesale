import { useEffect, useState } from "react";
import axios from "axios";

function DeliveryAreas() {
  const [areas, setAreas] = useState([]);

  const [form, setForm] = useState({
    area: "",
    pincode: "",
    deliveryCharge: "",
  });

  const loadAreas = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/delivery-areas"
    );

    setAreas(res.data.areas);
  };

  useEffect(() => {
    loadAreas();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addArea = async () => {
    if (
      !form.area ||
      !form.pincode ||
      !form.deliveryCharge
    ) {
      alert("Fill all fields");
      return;
    }

    await axios.post(
      "http://localhost:5000/api/delivery-areas",
      form
    );

    setForm({
      area: "",
      pincode: "",
      deliveryCharge: "",
    });

    loadAreas();
  };

  return (
    <div className="container mt-5">

      <h2>📍 Delivery Areas</h2>

      <div className="card p-3 shadow mb-4">

        <input
          className="form-control mb-2"
          placeholder="Area"
          name="area"
          value={form.area}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          placeholder="Pincode"
          name="pincode"
          value={form.pincode}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          placeholder="Delivery Charge"
          name="deliveryCharge"
          type="number"
          value={form.deliveryCharge}
          onChange={handleChange}
        />

        <button
          className="btn btn-success"
          onClick={addArea}
        >
          Add Area
        </button>

      </div>

      <table className="table table-bordered">

        <thead className="table-dark">
          <tr>
            <th>Area</th>
            <th>Pincode</th>
            <th>Charge</th>
          </tr>
        </thead>

        <tbody>

          {areas.map((area) => (
            <tr key={area._id}>
              <td>{area.area}</td>
              <td>{area.pincode}</td>
              <td>₹{area.deliveryCharge}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default DeliveryAreas;