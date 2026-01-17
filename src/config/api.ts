import axios from "axios";

export const Api = axios.create({
  baseURL: "http://192.168.0.160:3000",
  timeout: 1000,
  headers: {
    "Content-Type": "application/json",
  },
});
