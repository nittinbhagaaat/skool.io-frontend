import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import axios from "axios";
import LoadingComponent from "./components/common/LoadingComponent";

import { ThemeProvider } from "./context/ThemeProvider";
import { styles, syncThemeToDOM } from "./theme";

// Apply centralized color.js variables before initial render
syncThemeToDOM();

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
            classNames: styles.toastClassNames,
          }}
          closeButton
          duration={5000}
          richColors
          position="top-right"
        />
        {/* </StrictMode> */}
      </ThemeProvider>
    </BrowserRouter>
  </Suspense>
);
