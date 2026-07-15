import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import VegetableCard from "../components/VegetableCard";

function Home() {
  const [vegetables, setVegetables] = useState([]);

  useEffect(() => {
    fetchVegetables();
  }, []);

  const fetchVegetables = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/vegetables");
      setVegetables(res.data.vegetables);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="row">
          {vegetables.map((veg) => (
            <div className="col-md-4 mb-4" key={veg._id}>
              <VegetableCard veg={veg} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;