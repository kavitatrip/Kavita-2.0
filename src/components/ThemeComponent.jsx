import React, { createContext, useContext, useState } from "react";

export const ThemeContext = createContext();

export const ThemeComponentProvider = ({ children }) => {
  const [toggle, setToggle] = useState(false);

  const handleToggle = () => {
    setToggle(!toggle);
  };

  return (
      <ThemeContext.Provider value={{ toggle, handleToggle }}>
        {children}
      </ThemeContext.Provider>
  );
};

export const Theme = () => {
  const { toggle, handleToggle } = useContext(ThemeContext);

  return (
    <div>
      <div className={`${toggle ? "bg-black" : "bg-blue-300"} h-[100vh]`}>
      <button onClick={handleToggle}>Toggle</button>
      </div>
    </div>
  );
};

export default Theme;
