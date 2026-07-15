import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditVegetable() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [vegetable, setVegetable] = useState({
    name:"",
    tamilName:"",
    price:"",
    stock:"",
    unit:"kg"
  });


  useEffect(() => {
    getVegetable();
  }, []);


  const getVegetable = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/vegetables"
    );

    const veg = res.data.vegetables.find(
      item => item._id === id
    );

    setVegetable(veg);

  };


  const handleChange = (e)=>{

    setVegetable({
      ...vegetable,
      [e.target.name]: e.target.value
    });

  };


  const updateVegetable = async(e)=>{

    e.preventDefault();

    await axios.put(
      `http://localhost:5000/api/vegetables/${id}`,
      vegetable
    );

    alert("Vegetable Updated Successfully");

    navigate("/admin");

  };


  return (

    <div className="container mt-5">

      <h2>✏️ Edit Vegetable</h2>


      <form onSubmit={updateVegetable}>


        <input
        className="form-control mb-3"
        name="name"
        value={vegetable.name}
        onChange={handleChange}
        />


        <input
        className="form-control mb-3"
        name="tamilName"
        value={vegetable.tamilName}
        onChange={handleChange}
        />


        <input
        className="form-control mb-3"
        type="number"
        name="price"
        value={vegetable.price}
        onChange={handleChange}
        />


        <input
        className="form-control mb-3"
        type="number"
        name="stock"
        value={vegetable.stock}
        onChange={handleChange}
        />


        <button className="btn btn-success">
          Update
        </button>


      </form>

    </div>

  );

}

export default EditVegetable;