import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { ENV } from "@/config/env";
import { API_ENDPOINTS, STORAGE_KEYS } from "@/constants/api";
import { secureStorage } from "@/storage/secureStorage";
import { ApiError } from "@/types/realtime";

/** Config flag marking a request as already retried, to avoid infinite refresh loops. */
interface RetryableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export const apiClient: AxiosInstance = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.REQUEST_TIMEOUT_MS,
  headers: { "Content-Type": "application/json" },
});

// ---- Authorization interceptor ----
apiClient.interceptors.request.use(async (config) => {
  const token = await secureStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

// ---- Refresh-token support: queue requests while a refresh is in flight ----
let isRefreshing = false;
let refreshQueue: Array<(token: string | null) => void> = [];

function resolveQueue(token: string | null) {
  refreshQueue.forEach((cb) => cb(token));
  refreshQueue = [];
}

async function performRefresh(): Promise<string | null> {
  const refreshToken = await secureStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  if (!refreshToken) return null;
  try {
    const { data } = await axios.post(`${ENV.API_URL}${API_ENDPOINTS.REFRESH_TOKEN}`, { refreshToken });
    await secureStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.accessToken);
    if (data.refreshToken) await secureStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken);
    return data.accessToken as string;
  } catch {
    await secureStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    await secureStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    return null;
  }
}

// ---- Global error normalization + 401 refresh flow ----
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryableConfig | undefined;

    if (error.response?.status === 401 && original && !original._retry && !ENV.USE_MOCK_API) {
      original._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;
        const newToken = await performRefresh();
        isRefreshing = false;
        resolveQueue(newToken);
      }

      return new Promise((resolve, reject) => {
        refreshQueue.push((token) => {
          if (!token) {
            reject(normalizeError(error));
            return;
          }
          original.headers.set("Authorization", `Bearer ${token}`);
          resolve(apiClient(original));
        });
      });
    }

    return Promise.reject(normalizeError(error));
  }
);

export function normalizeError(error: AxiosError | Error): ApiError {
  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED") {
      return { message: "Request timed out. Please try again.", code: "TIMEOUT" };
    }
    if (!error.response) {
      return { message: "Network error. Check your connection.", code: "NETWORK" };
    }
    const status = error.response.status;
    const serverMessage = (error.response.data as { message?: string } | undefined)?.message;
    if (status === 401 || status === 403) {
      return { message: serverMessage ?? "Session expired. Please log in again.", status, code: "AUTH" };
    }
    if (status >= 500) {
      return { message: serverMessage ?? "Server error. Please try again shortly.", status, code: "SERVER" };
    }
    return { message: serverMessage ?? "Something went wrong.", status, code: "UNKNOWN" };
  }
  return { message: error.message || "Unexpected error.", code: "UNKNOWN" };
}
