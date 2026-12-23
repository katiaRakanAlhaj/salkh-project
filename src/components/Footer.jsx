import useFetchData from "../hooks/useFetchData";
import "swiper/css";
import "swiper/css/pagination";

import "./footer-styles.css";
import { useLocation } from "react-router-dom";
import UpperFooter from "./footer/upperFooter";
import BottomFooter from "./footer/bottomFooter";
import BottomBottomFooter from "./footer/BottomBottomFooter";

function Footer() {
  const location = useLocation();
  const { data: contactData, error } = useFetchData("contact_info");

  // Hide footer if there's an error
  if (error) {
    return null;
  }

  return (
    <>
      {/* Show UpperFooter only if not on project page */}
      {!location.pathname.includes("project") && <UpperFooter />}
      <BottomFooter contactData={contactData} />
      <BottomBottomFooter contactData={contactData} />
    </>
  );
}

export default Footer;
