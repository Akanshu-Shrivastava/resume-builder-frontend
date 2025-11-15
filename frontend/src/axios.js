import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:5000/api", // 👈 change port if your backend uses a different one
});

export default instance;
