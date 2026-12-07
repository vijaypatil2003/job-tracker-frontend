import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppRoutes from "./routes/AppRoutes";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./theme/ThemeContext";
import { queryClient } from "./api/queryClient";
import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation}>
          <ThemeProvider>
            <QueryClientProvider client={queryClient}>
              <BrowserRouter>
                <AppRoutes />
                <ToastContainer position="top-right" />
              </BrowserRouter>
            </QueryClientProvider>
          </ThemeProvider>
        </LazyMotion>
      </MotionConfig>
    </ErrorBoundary>
  </React.StrictMode>,
);
