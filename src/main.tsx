import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AppProvider } from "./context/AppContext.tsx";
import "leaflet/dist/leaflet.css";
import { SocketProvider } from "./context/SocketContext.tsx";

export const authService = "https://tomato-auth-g09d.onrender.com";
export const restaurantService = "https://restaurant-service-cang.onrender.com";
export const utilsService = "https://utils-service-os58.onrender.com";
export const realtimeService = "https://realtime-service-nvyh.onrender.com";
export const riderService = "https://rider-service-9b6h.onrender.com";
export const adminService = "https://admin-service-ep64.onrender.com";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="615831687508-qicd4u70fd6i3oir3qo56sa4ur3b3se1.apps.googleusercontent.com">
      <AppProvider>
        <SocketProvider>
          <App />
        </SocketProvider>
      </AppProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);
