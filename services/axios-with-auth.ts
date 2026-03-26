import axios from "axios";
import { setupAxiosInterceptors } from "@/services/axios-interceptor";

const axiosWithAuth = axios.create();

// Setup interceptors
setupAxiosInterceptors(axiosWithAuth);

export default axiosWithAuth;
