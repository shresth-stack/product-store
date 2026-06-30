import { useDispatch, useSelector } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeCartItem,
} from "../redux/actions/cartActions";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-20 text-3xl">
        Cart is Empty
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="space-y-6">

        {cartItems.map((item) => (

          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md flex p-5 gap-6"
          >

            <img
              src={item.image}
              alt={item.title}
              className="w-36 h-36 rounded object-cover"
            />

            <div className="flex-1">

              <h2 className="text-2xl font-semibold">
                {item.title}
              </h2>

              <p className="text-blue-600 text-xl font-bold mt-2">
                ₹ {item.price}
              </p>

              <div className="flex items-center gap-4 mt-5">

                <button
                  onClick={() =>
                    dispatch(decreaseQuantity(item))
                  }
                  className="bg-red-500 text-white w-10 h-10 rounded"
                >
                  -
                </button>

                <span className="text-xl font-bold">
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    dispatch(increaseQuantity(item))
                  }
                  className="bg-green-500 text-white w-10 h-10 rounded"
                >
                  +
                </button>

              </div>

              <button
                onClick={() =>
                  dispatch(removeCartItem(item.id))
                }
                className="mt-5 bg-gray-800 text-white px-5 py-2 rounded hover:bg-black"
              >
                Remove
              </button>

            </div>

          </div>

        ))}

      </div>

      <div className="mt-10 bg-white rounded-xl shadow p-6">

        <h2 className="text-3xl font-bold">
          Total : ₹ {totalPrice}
        </h2>

      </div>

    </div>
  );
}

export default Cart;