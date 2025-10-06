import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/css/style.css";
import UserProfile from "./assets/components/basic/UserProfile";
import Logo from "./assets/components/logo/Logo";
import Login from "./assets/pages/public/authentication/Login";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div>
      <Login />
    </div>
  </StrictMode>
);
