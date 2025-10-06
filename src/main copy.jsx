import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/css/style.css";
import UserProfile from "./assets/components/basic/UserProfile";
import Logo from "./assets/components/logo/Logo";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="bg-blue-500">
      <div>Welcome</div>
      <UserProfile />
      <UserProfile
        avatar="https://i.pravatar.cc/150?img=5"
        username="Riki Fauzia"
        email="rikifauzianurjaman"
      />
    </div>
    <div className="p-2">
      <Logo />
    </div>
  </StrictMode>
);
