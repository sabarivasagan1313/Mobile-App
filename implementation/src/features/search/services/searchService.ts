import axios from "axios";
import { ENV } from "@/config/env";
import { SearchQuery, SearchResult } from "../types/search.types";
import { secureStorage } from "@/storage/secureStorage";

export const searchApi = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.REQUEST_TIMEOUT_MS,
  headers: { "Content-Type": "application/json" },
});

searchApi.interceptors.request.use(async (config) => {
  const token = await secureStorage.getItem("authToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const searchService = {
  messages: (query: SearchQuery) => searchApi.get<SearchResult[]>("/search/messages", { params: query }),
  contacts: (query: SearchQuery) => searchApi.get<SearchResult[]>("/search/contacts", { params: query }),
  media: (query: SearchQuery) => searchApi.get<SearchResult[]>("/search/media", { params: query }),
  documents: (query: SearchQuery) => searchApi.get<SearchResult[]>("/search/documents", { params: query }),
  links: (query: SearchQuery) => searchApi.get<SearchResult[]>("/search/links", { params: query }),
  groups: (query: SearchQuery) => searchApi.get<SearchResult[]>("/search/groups", { params: query }),
  channels: (query: SearchQuery) => searchApi.get<SearchResult[]>("/search/channels", { params: query }),
};
