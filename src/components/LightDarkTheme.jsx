import { useState } from "react";
import "../theme.css";
import { useTheme } from "../utilities/Theme-Context";

const LightDarkTheme = () => {
  const { darkThemeToggle, handleToggle } = useTheme();

  return (
    <>
      <div>
        <button onClick={handleToggle}>Toggle Theme</button>
      </div>

      <div
        style={{
          backgroundColor: darkThemeToggle ? "black" : "white",
          height: "100vh",
        }}
      ></div>
    </>
  );
};

export default LightDarkTheme;
