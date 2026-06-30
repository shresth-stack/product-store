import api from "../../services/api";
import { GET_PRODUCTS } from "../types/productTypes";

// Thunk Action
export const fetchProducts = () => {
  return async (dispatch) => {
    try {
      const response = await api.get("/products");

      dispatch({
        type: GET_PRODUCTS,
        payload: response.data,
      });
    } catch (error) {
      console.log(error);
    }
  };
};