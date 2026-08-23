import axios from "axios";

const BASE = "http://localhost:8080/api/admin";

export const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

export const isAdminUser = () => getStoredUser()?.role === "admin";

export const adminRequest = async (method, path, data) => {
  const token = localStorage.getItem("token");
  const res = await axios({
    method,
    url: `${BASE}${path}`,
    data,
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
