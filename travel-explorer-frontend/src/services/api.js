import axios from "axios";

const api = axios.create({
 baseURL: "https://travel-explorer-2rzi.onrender.com"
});

export default api;