import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }) {
  const [darkThemeToggle, setDarkThemeToggle] = useState(false);

  const handleToggle = () => {
    setDarkThemeToggle(!darkThemeToggle);
  };

  // const theme = darkThemeToggle ? 'b' : 'white';
  
  return (
    <>
      <ThemeContext.Provider value={{ darkThemeToggle, handleToggle }}>
        {children}
      </ThemeContext.Provider>
    </>
  );
}
