import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import axios from "axios";
import LoadingComponent from "./components/common/LoadingComponent";

import { ThemeProvider } from "./context/ThemeProvider";

axios.interceptors.request.use(
  (request) => {
    const token = localStorage.getItem("token");
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

createRoot(document.getElementById("root")).render(
  <Suspense fallback={<LoadingComponent />}>
    <BrowserRouter>
      <ThemeProvider>
        {/* <StrictMode> */}
        <App />
        <Toaster
          toastOptions={{
            classNames: {
              toast:
                "bg-gray-900 text-white border border-gray-700 rounded-lg shadow-lg",
              success: "bg-green-700",
              error: "bg-red-700",
              warning: "bg-yellow-600 text-black",
              info: "bg-gray-800",
              title: "text-white font-semibold",
              description: "text-gray-300",
            },
          }}
          duration={5000}
          richColors
          position="top-right"
        />
        {/* </StrictMode> */}
      </ThemeProvider>
    </BrowserRouter>
  </Suspense>
);
