import { useEffect, useState } from "react";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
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
import NotFound from "./pages/NotFound";
import SingleTeam from "./components/singleTeam";
import useFetchData from "./hooks/useFetchData"; // Import your useFetchData hook
import { MyContext } from "./components/store";

// Used only until the dashboard colors arrive on a visitor's first visit.
const DEFAULT_PRIMARY_COLOR = "#17181a";
const DEFAULT_SECONDARY_COLOR = "#e35c38";

const useSetColors = () => {
  // Returns the saved colors immediately on later visits.
  const { data: colorData } = useFetchData("settings");

  useEffect(() => {
    const { style } = document.documentElement;
    style.setProperty(
      "--color-primary",
      colorData?.primary_color || DEFAULT_PRIMARY_COLOR
    );
    style.setProperty(
      "--color-secondary",
      colorData?.secondary_color || DEFAULT_SECONDARY_COLOR
    );
  }, [colorData]);
};

// Created once, outside App, so a re-render never reloads the current page.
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
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

function App() {
  // Call the useSetColors hook to set colors
  useSetColors();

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
