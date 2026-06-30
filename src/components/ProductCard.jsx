import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/actions/cartActions";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  
  // 1. Get the cart items from the Redux store
  const cartItems = useSelector((state) => state.cart.cartItems);

  // 2. Check if this specific product is already inside the cart
  const inCartItem = cartItems.find(
    (item) => item.productId === product.id || item.id === product.id
  );

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-60 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-semibold">
          {product.title}
        </h2>

        <p className="text-blue-600 text-2xl font-bold mt-2">
          ₹ {product.price}
        </p>

        {/* 3. Conditionally change the button styling and text */}
        <button
          onClick={() => dispatch(addToCart(product))}
          className={`mt-4 w-full py-2 rounded-lg font-semibold transition ${
            inCartItem
              ? "bg-green-600 hover:bg-green-700 text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {inCartItem ? `Add More (${inCartItem.quantity} in Cart)` : "Add To Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;