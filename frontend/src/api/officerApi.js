import api from "./axios";
import { API_ROUTES } from "./routes";

export const officerLogin = async (credentials) => {
  const response = await api.post(API_ROUTES.OFFICER.LOGIN, credentials);
  console.log("Officer Login Response:", response.data);

  return response.data;
};

export const officerRegister = async (officerData) => {
  const response = await api.post(API_ROUTES.OFFICER.REGISTER, officerData);
  console.log("Officer Register Response:", response.data);

  return response.data;
};
