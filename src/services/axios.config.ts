import axios, { AxiosRequestConfig, RawAxiosRequestHeaders } from "axios";

// configurations
export const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

const headers: Partial<RawAxiosRequestHeaders> = {
  "Content-Type": "application/json",
};

const configurations: AxiosRequestConfig = {
  baseURL: "", // let the axiosBaseQuery handle it
  timeout: 5000, // Request timeout in milliseconds
  headers: headers,
  withCredentials: true
};

export const axiosInstance = axios.create(configurations);
