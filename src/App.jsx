import { useEffect, useState } from "react";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import "./App.css";
import "./index.css";
import Wrapper from "./Wrapper/Wrapper";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import { SingleService } from "./components/home/ServicesInHome";
import Gallery from "./pages/Gallery";
import SingleProject from "./components/SingleProject";
import Projects_page from "./components/home/Projects_page";
import Service from "./components/singleServcie";
import i18next from "i18next";
import SingleTeam from "./components/singleTeam";
import useFetchData from "./hooks/useFetchData"; // Import your useFetchData hook
import { MyContext } from "./components/store";

const useSetColors = () => {
  const { data: colorData, loading } = useFetchData("settings");

  useEffect(() => {
    // Check local storage for colors
    const storedPrimaryColor = localStorage.getItem("primaryColor");
    const storedSecondaryColor = localStorage.getItem("secondaryColor");

    // Set default colors immediately when the component mounts
    const defaultPrimaryColor = "#FFFFFF";
    const defaultSecondaryColor = "#FFFFFF";

    // Use stored colors if available, otherwise use defaults
    const primaryColor = storedPrimaryColor || defaultPrimaryColor;
    const secondaryColor = storedSecondaryColor || defaultSecondaryColor;

    // Apply colors to CSS variables
    document.documentElement.style.setProperty("--color-primary", primaryColor);
    document.documentElement.style.setProperty(
      "--color-secondary",
      secondaryColor
    );

    // Log colorData to check its structure
    console.log("colorData:", colorData);
    if (!loading && colorData) {
      // Use fallback colors if primary or secondary colors are undefined
      const newPrimaryColor = colorData.primary_color || defaultPrimaryColor; // Fallback to white
      const newSecondaryColor =
        colorData.secondary_color || defaultSecondaryColor;

      // Update local storage with the new colors
      localStorage.setItem("primaryColor", newPrimaryColor);
      localStorage.setItem("secondaryColor", newSecondaryColor);

      // Apply the new colors
      document.documentElement.style.setProperty(
        "--color-primary",
        newPrimaryColor
      );
      document.documentElement.style.setProperty(
        "--color-secondary",
        newSecondaryColor
      );
    }
  }, [colorData, loading]);
};

function App() {
  // Call the useSetColors hook to set colors
  useSetColors();

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Wrapper />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/ss/:id" element={<SingleService />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/project/:id" element={<SingleProject />} />
        <Route path="/projects" element={<Projects_page />} />
        <Route path="/service/:id" element={<Service />} />
        <Route path="/team/:id" element={<SingleTeam />} />
      </Route>
    )
  );

  const [language, setLanguage] = useState(false);

  return (
    <div
      style={{
        fontFamily:
          i18next.resolvedLanguage === "en"
            ? `Oswald, sans-serif`
            : "Noto Kufi Arabic, sans-serif",
      }}
      className="relative"
    >
      {/* <div className="w-[1px] h-full bg-[#f4f4f4] col-span-1"></div>
      <div className="w-[1px] h-full bg-[#f4f4f4] col-span-1"></div>
      <div className="w-[1px] h-full bg-[#f4f4f4] col-span-1"></div>
      <div className="w-[1px] h-full bg-[#f4f4f4] col-span-1"></div> */}
      <MyContext.Provider
        value={{
          language,
          setLanguage,
        }}
      >
        <RouterProvider router={router} />
      </MyContext.Provider>
    </div>
  );
}

export default App;
