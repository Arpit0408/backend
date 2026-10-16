import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:2300/notes",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
