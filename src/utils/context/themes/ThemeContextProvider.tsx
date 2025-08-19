import React, { useState, useEffect } from "react";
import { IChildProps, ThemeMode } from "@/utils/types";
import ThemeContext from "./themeContext";


const ThemeContextProvider: React.FC<IChildProps> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>("first");

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "first" || storedTheme === "second" ||storedTheme === "third") {
      setTheme(storedTheme);
    }
  }, []);

  const toggle = (clickedTheme:ThemeMode) => {
    const newTheme: ThemeMode = clickedTheme;
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContextProvider;