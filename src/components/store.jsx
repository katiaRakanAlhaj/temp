import React, { createContext, useContext, useState, useEffect } from 'react';

export const MyContext = createContext();

export const MyProvider = ({ children }) => {
  const { data: colorData, loading } = useFetchData("settings");
  
  const [primaryColor, setPrimaryColor] = useState("#FFFFFF");
  const [secondaryColor, setSecondaryColor] = useState("#FFFFFF");

  useEffect(() => {
    if (!loading && colorData) {
      setPrimaryColor(colorData.primary_color || "#FFFFFF");
      setSecondaryColor(colorData.secondary_color || "#FFFFFF");
      
      // Apply colors to CSS variables
      document.documentElement.style.setProperty("--color-primary", primaryColor);
      document.documentElement.style.setProperty("--color-secondary", secondaryColor);
    }
  }, [colorData, loading]);

  return (
    <MyContext.Provider value={{primaryColor, secondaryColor }}>
      {children}
    </MyContext.Provider>
  );
};

export const useMyContext = () => useContext(MyContext);