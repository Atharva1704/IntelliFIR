import api from "./axios";
import { API_ROUTES } from "./routes";

export const login = async (credentials) => {
  const response = await api.post(API_ROUTES.AUTH.LOGIN, credentials);
  console.log("Login Response:", response);

  return response.data;
};

export const register = async (userData) => {
  const response = await api.post(API_ROUTES.AUTH.REGISTER, userData);
  console.log("Register Response:", response);

  return response.data;
};
