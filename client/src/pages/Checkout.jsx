import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";
import { toast } from "react-toastify";

function Checkout() {
  const { cart, grandTotal, setCart } = useContext(CartContext);

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
    area: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Fixed delivery charge
  const shippingCharge = 50;

  // Total bill
  const totalAmount = grandTotal + shippingCharge;

  // Load Razorpay Script
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const placeOrder = async () => {
    if (
      !form.customerName ||
      !form.phone ||
      !form.address ||
      !form.area ||
      !form.pincode
    ) {
      toast.warning("Please fill all the required fields.");
      return;
    }

    const loaded = await loadRazorpay();

    if (!loaded) {
      toast.error("Unable to load Razorpay.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/payment/create",
        {
          amount: totalAmount,
        }
      );

      const razorpayOrder = response.data.order;

      const options = {
        // Replace with your actual Razorpay Test Key
        key: "YOUR_RAZORPAY_KEY_ID",

        amount: razorpayOrder.amount,

        currency: "INR",

        name: "Vegetable Wholesale",

        description: "Vegetable Order Payment",

        order_id: razorpayOrder.id,

        handler: async function (paymentResponse) {
          try {
            await axios.post(
              "http://localhost:5000/api/orders",
              {
                customerName: form.customerName,
                phone: form.phone,
                address: form.address,
                area: form.area,
                pincode: form.pincode,

                products: cart.map((item) => ({
                  vegetableId: item._id,
                  name: item.name,
                  price: item.price,
                  quantity: item.quantity,
                })),

                subtotal: grandTotal,
                deliveryCharge: shippingCharge,
                totalAmount: totalAmount,

                paymentStatus: "Paid",
                paymentMethod: "Online Payment",

                razorpayOrderId:
                  paymentResponse.razorpay_order_id,

                razorpayPaymentId:
                  paymentResponse.razorpay_payment_id,

                razorpaySignature:
                  paymentResponse.razorpay_signature,
              }
            );

            toast.success("🎉 Order Placed Successfully!");

            setCart([]);

            setForm({
              customerName: "",
              phone: "",
              address: "",
              area: "",
              pincode: "",
            });
          } catch (error) {
            console.error(error);

            toast.error(
              error.response?.data?.message ||
                "Failed to save order."
            );
          }
        },

        prefill: {
          name: form.customerName,
          contact: form.phone,
        },

        theme: {
          color: "#198754",
        },
      };

      const paymentObject = new window.Razorpay(options);

      paymentObject.open();
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Payment Failed"
      );
    }
  };

  return (
    <div className="container mt-5">

      <h2>📦 Checkout</h2>

      <input
        className="form-control mb-3"
        placeholder="Customer Name"
        name="customerName"
        value={form.customerName}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="Mobile Number"
        name="phone"
        value={form.phone}
        onChange={handleChange}
      />

      <textarea
        className="form-control mb-3"
        placeholder="Delivery Address"
        name="address"
        value={form.address}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="Area"
        name="area"
        value={form.area}
        onChange={handleChange}
      />

      <input
        className="form-control mb-3"
        placeholder="Pincode"
        name="pincode"
        value={form.pincode}
        onChange={handleChange}
      />

      <div className="alert alert-info">
        <strong>Payment Mode:</strong> Full Payment Only
      </div>

      <hr />

      <h5>Vegetables Total : ₹{grandTotal}</h5>

      <h5>Delivery Charge : ₹{shippingCharge}</h5>

      <h3 className="text-success">
        Total Amount : ₹{totalAmount}
      </h3>

      <div className="alert alert-warning mt-3">
        <strong>Payment Policy</strong>

        <ul className="mb-0">
          <li>Cash on Delivery is not available.</li>
          <li>Only Full Payment is accepted.</li>
          <li>No Return or Exchange after purchase.</li>
        </ul>
      </div>

      <button
        className="btn btn-success w-100"
        onClick={placeOrder}
      >
        Proceed to Payment
      </button>

    </div>
  );
}

export default Checkout;