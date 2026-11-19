import axios from "axios";

async function registerUser(formdata) {
  const response = await axios.post("/api/auth/register", formdata);
  return response.data;
}

async function loginUser(formdata) {
  const response = await axios.post("/api/auth/login", formdata);
  return response.data;
}

export { registerUser, loginUser };
