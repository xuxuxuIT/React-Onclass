import React from "react";
import ReactDOM from "react-dom/client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Dữ liệu được coi là fresh trong 15 giây
      staleTime: 15000,

      // Cache không hoạt động được giữ tối đa 5 phút
      gcTime: 5 * 60 * 1000,

      // Tự refetch khi quay lại tab
      refetchOnWindowFocus: true,

      // Tự refetch khi kết nối mạng trở lại
      refetchOnReconnect: true,

      // Refetch khi component mount nếu dữ liệu stale
      refetchOnMount: true,

      retry: 1,
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
);
