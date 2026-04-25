import { config } from "@/config";
import axios from "axios";

// Log do ambiente
if (__DEV__) {
  console.log("📡 API initialized with baseURL:", config.API_URL);
}

export const api = axios.create({
  baseURL: config.API_URL,
  timeout: config.REQUEST_TIMEOUT,
  // Usar o adapter padrão (que será interceptado por MSW)
  adapter: undefined, // let axios choose the right adapter
});

// Adicionar interceptores para logging
api.interceptors.request.use((config) => {
  console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.url}`);
  console.log(`   Full URL: ${config.baseURL}${config.url}`);
  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log(`📥 API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error(`❌ API Error:`, error.message);
    if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Data:`, error.response.data);
    }
    return Promise.reject(error);
  }
);
