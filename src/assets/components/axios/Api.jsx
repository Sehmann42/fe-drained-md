import axios from "axios";

const backend_url = import.meta.env.VITE_BACKEND_URL

/**
 * Shared axios instance for all backend requests.
 * The base URL comes from the VITE_BACKEND_URL environment variable
 * (.env.development / .env.production).
 */
const api = axios.create({
  baseURL: backend_url
});

export default api;