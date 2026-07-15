import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    grandTotal,
  } = useContext(CartContext);

  return (
    <div className="container mt-5">
      <h2>🛒 Shopping Cart</h2>

      {cart.length === 0 ? (
        <h4 className="mt-4">Your cart is empty.</h4>
      ) : (
        <>
          <table className="table table-bordered mt-4">
            <thead>
              <tr>
                <th>Vegetable</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
              </tr>
            </thead>

            <tbody>
              {cart.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>

                  <td>₹{item.price}</td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => decreaseQuantity(item._id)}
                    >
                      -
                    </button>

                    <span className="mx-3">
                      {item.quantity}
                    </span>

                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => increaseQuantity(item._id)}
                    >
                      +
                    </button>
                  </td>

                  <td>
                    ₹{item.price * item.quantity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="text-end">
            Grand Total : ₹{grandTotal}
          </h3>

          <Link
  to="/checkout"
  className="btn btn-success float-end"
>
  Proceed to Checkout
</Link>
        </>
      )}
    </div>
  );
}

export default Cart;