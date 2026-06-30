import {
  GET_CART,
  ADD_CART,
  UPDATE_CART,
  DELETE_CART,
} from "../types/cartTypes";

const initialState = {
  cartItems: [],
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_CART:
      return {
        ...state,
        cartItems: action.payload,
      };

    case ADD_CART:
      return {
        ...state,
        cartItems: [...state.cartItems, action.payload],
      };

    case UPDATE_CART:
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      };

    case DELETE_CART:
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.id !== action.payload
        ),
      };

    default:
      return state;
  }
};

export default cartReducer;