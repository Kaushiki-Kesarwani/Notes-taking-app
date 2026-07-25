import axios from "axios";

const api = axios.create({
  baseURL: "https://thinkboard-backend-jiup.onrender.com/api",
  withCredentials: true, //withCredentials: true tells Axios to include cookies with requests.
});

export default api; 