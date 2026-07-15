import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function VegetableCard({ veg }) {
    const {addToCart}=useContext(CartContext);
  return (
    <div className="card shadow h-100">

   <img
src={
 veg.image
 ? `http://localhost:5000${veg.image}`
 : "https://via.placeholder.com/300"
}
alt={veg.name}
style={{
 height:"220px",
 objectFit:"cover"
}}
/>

      <div className="card-body">

        <h3>{veg.name}</h3>

        <p>
          <strong>Tamil:</strong> {veg.tamilName}
        </p>

        <h5 className="text-success">
          ₹{veg.price}/{veg.unit}
        </h5>

        <p>Stock : {veg.stock}</p>

        <button
className="btn btn-success w-100"
onClick={()=>addToCart(veg)}
>
Add to Cart 🛒
</button>

      </div>
    </div>
  );
}

export default VegetableCard;