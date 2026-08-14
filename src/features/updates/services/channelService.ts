import axios from "axios";
import { ENV } from "@/config/env";
import { Channel, ChannelUpdate } from "../types/updates.types";
import { secureStorage } from "@/storage/secureStorage";

export const updatesApi = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.REQUEST_TIMEOUT_MS,
  headers: { "Content-Type": "application/json" },
});

updatesApi.interceptors.request.use(async (config) => {
  const token = await secureStorage.getItem("authToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

updatesApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      // Auth/session recovery can be connected to the existing auth store.
    }
    return Promise.reject(error);
  },
);

export const channelService = {
  list: (page = 1) => updatesApi.get<Channel[]>("/channels", { params: { page } }),
  get: (id: string) => updatesApi.get<Channel>(`/channels/${id}`),
  create: (payload: Pick<Channel, "name" | "username" | "description"> & { avatar?: string }) => updatesApi.post<Channel>("/channels", payload),
  update: (id: string, payload: Partial<Channel>) => updatesApi.patch<Channel>(`/channels/${id}`, payload),
  remove: (id: string) => updatesApi.delete(`/channels/${id}`),
  follow: (id: string) => updatesApi.post(`/channels/${id}/follow`),
  unfollow: (id: string) => updatesApi.delete(`/channels/${id}/follow`),
  updates: (id: string, page = 1) => updatesApi.get<ChannelUpdate[]>(`/channels/${id}/updates`, { params: { page } }),
  publish: (id: string, payload: Omit<ChannelUpdate, "id" | "channelId" | "timestamp" | "reactions">) =>
    updatesApi.post<ChannelUpdate>(`/channels/${id}/updates`, payload),
};
