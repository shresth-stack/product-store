import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  // THE FIX: Add up the quantity of every item in the cart
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">
          Redux Store
        </h1>

        <div className="flex gap-8 text-lg">
          <Link
            to="/"
            className="hover:text-gray-200 transition"
          >
            Home
          </Link>

          {/* Change this to use our new totalQuantity variable */}
          <Link
            to="/cart"
            className="hover:text-gray-200 transition"
          >
            Cart ({totalQuantity})
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;