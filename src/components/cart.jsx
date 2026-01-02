import React from "react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { useEcommerce } from "../contexts/EcommerceContext";
import { BASE_URL } from './../config';

const Cart = () => {
  const { removeFromCart, updateQuantity, cartItems, searchTerm } =
    useEcommerce();

  const calculateTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const finalProducts = cartItems.filter((product) =>
    (
      product.name?.toLowerCase() +
      product.category?.toLowerCase() +
      product.specs?.toLowerCase()
    ).includes(searchTerm?.toLowerCase() || "")
  );

  console.log("cartItems:", cartItems);
  console.log("finalProducts:", finalProducts);

  return (
    <div className="min-h-screen px-10 py-10 bg-[#E0FAF5]">
      <div className="bg-white p-10 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            My Cart ({cartItems.length} items)
          </h1>
          <Link
            to="/"
            className="text-green-600 font-medium flex items-center gap-1"
          >
            ← Continue Shopping
          </Link>
        </div>

        {/* Header */}
        <div className="grid grid-cols-5 font-semibold text-gray-500 border-b pb-3">
          <p className="col-span-2">PRODUCT</p>
          <p>PRICE</p>
          <p>QTY</p>
          <p>TOTAL</p>
        </div>

        {/* Cart Items */}
        {cartItems.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500 text-lg">Your cart is empty</p>
            <Link
              to="/"
              className="text-cyan-500 hover:underline mt-2 inline-block"
            >
              Start shopping
            </Link>
          </div>
        ) : (
          <>
            {finalProducts.map((item) => (
              <div
                key={item.id} 
                className="grid grid-cols-5 items-center border-b py-4"
              >
                <div className="col-span-2 flex gap-6 items-center">
                  <img
                    src={`${BASE_URL}${item.image}`}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div>
                    <h1 className="font-bold text-lg">{item.name}</h1>
                    <p className="text-gray-500">{item.category}</p>
                    <p className="text-gray-500 text-sm">{item.specs}</p>
                  </div>
                </div>

                <div className="font-bold text-lg">₹{item.price}</div>

                <div className="flex gap-2 items-center">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span className="font-bold text-lg w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <div className="font-bold text-lg">
                    ₹{item.price * item.quantity}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)} 
                    className="text-red-600 hover:text-red-800 ml-4"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            ))}

            {/* Total Section */}
            <div className="mt-8 text-right">
              <div className="text-2xl font-bold">Total: ₹{calculateTotal()}</div>
              <button className="mt-4 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white px-8 py-3 rounded-lg font-bold hover:opacity-90">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
