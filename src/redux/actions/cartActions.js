import api from "../../services/api";
import {
  ADD_CART,
  GET_CART,
  UPDATE_CART,
  DELETE_CART,
} from "../types/cartTypes";

// Fetch Cart
export const fetchCart = () => {
  return async (dispatch) => {
    try {
      const response = await api.get("/cartItems");

      dispatch({
        type: GET_CART,
        payload: response.data,
      });
    } catch (error) {
      console.log(error);
    }
  };
};

// Add To Cart
export const addToCart = (product) => {
  return async (dispatch) => {
    try {
      // Get all cart items
      const cartResponse = await api.get("/cartItems");

      // Check if this product already exists in the cart
      const existingItem = cartResponse.data.find(
        (item) => item.productId === product.id
      );

      if (existingItem) {
        // Increase quantity
        const updatedItem = {
          ...existingItem,
          quantity: existingItem.quantity + 1,
        };

        const response = await api.patch(
          `/cartItems/${existingItem.id}`,
          updatedItem
        );

        dispatch({
          type: UPDATE_CART,
          payload: response.data,
        });
      } else {
        // Add new item
        const newItem = {
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
        };

        const response = await api.post("/cartItems", newItem);

        dispatch({
          type: ADD_CART,
          payload: response.data,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
};

// Increase Quantity
export const increaseQuantity = (item) => {
  return async (dispatch) => {
    try {
      const updatedItem = {
        ...item,
        quantity: item.quantity + 1,
      };

      const response = await api.patch(
        `/cartItems/${item.id}`,
        updatedItem
      );

      dispatch({
        type: UPDATE_CART,
        payload: response.data,
      });
    } catch (error) {
      console.log(error);
    }
  };
};

// Decrease Quantity
export const decreaseQuantity = (item) => {
  return async (dispatch) => {
    try {
      if (item.quantity === 1) {
        await api.delete(`/cartItems/${item.id}`);

        dispatch({
          type: DELETE_CART,
          payload: item.id,
        });
      } else {
        const updatedItem = {
          ...item,
          quantity: item.quantity - 1,
        };

        const response = await api.patch(
          `/cartItems/${item.id}`,
          updatedItem
        );

        dispatch({
          type: UPDATE_CART,
          payload: response.data,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
};

// Remove Item
export const removeCartItem = (id) => {
  return async (dispatch) => {
    try {
      await api.delete(`/cartItems/${id}`);

      dispatch({
        type: DELETE_CART,
        payload: id,
      });
    } catch (error) {
      console.log(error);
    }
  };
};