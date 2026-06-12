import api from "./axios";
import { API_ROUTES } from "./routes";

export const createFir = async (data) => {
  const response = await api.post(API_ROUTES.FIR.CREATE, data);
  console.log("Create FIRs Response:", response.data);

  return response.data;
};

export const getAllFirs = async () => {
  const response = await api.get(API_ROUTES.FIR.FETCH_ALL);
  console.log("Get all FIRs Response:", response.data);

  return response.data;
};
