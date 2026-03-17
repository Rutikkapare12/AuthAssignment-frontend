import api from "./api";

export const registerUser = (data) => {
  return api.post("/auth/register", data);
};

export const loginUser = (data) => {
  return api.post("/auth/login", data);
};

export const getUser = (token) => {
  return api.get("/auth/me");
};

export const logoutUser = (token) => {
  return api.post("/auth/logout");
};
