import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AddVegetable() {
  const [formData, setFormData] = useState({
    name: "",
    tamilName: "",
    category: "Vegetable",
    price: "",
    stock: "",
    unit: "kg",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (
      !formData.name ||
      !formData.price ||
      !formData.stock
    ) {
      toast.warning("Please fill all required fields.");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/vegetables",
        formData
      );

      toast.success("🥬 Vegetable Added Successfully!");

      setFormData({
        name: "",
        tamilName: "",
        category: "Vegetable",
        price: "",
        stock: "",
        unit: "kg",
        image: "",
      });
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to Add Vegetable"
      );
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4">🥬 Add Vegetable</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          placeholder="Vegetable Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          placeholder="Tamil Name"
          name="tamilName"
          value={formData.tamilName}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          placeholder="Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="number"
          placeholder="Price"
          name="price"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="number"
          placeholder="Stock"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          placeholder="Unit"
          name="unit"
          value={formData.unit}
          onChange={handleChange}
        />

        <input
          className="form-control mb-4"
          placeholder="Image Path (Example: /images/tomato.jpg)"
          name="image"
          value={formData.image}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="btn btn-success w-100"
        >
          Save Vegetable
        </button>

      </form>

    </div>
  );
}

export default AddVegetable;