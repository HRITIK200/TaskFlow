
import React from "react";
import ReactDOM from "react-dom/client";

import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";

import App from "./App";
import AuthProvider from "./context/AuthContext";

import { store } from "./app/store";
import { queryClient } from "./app/queryClient";

import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>
);
