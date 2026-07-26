import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "./axiosBaseQuery";

export const apiQuery = createApi({
  reducerPath: "apiQuery",
  baseQuery: axiosBaseQuery({
    // if it is deployed on k8s cluster, get the baseurl will fallback to /api at docker build at the command running moment since it can accessed to .env.local
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "/api",
  }),
  endpoints: () => ({}),
});
