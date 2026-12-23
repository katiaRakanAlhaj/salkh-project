import { useEffect, useState } from "react";
import i18next from "i18next";
import Loader from "./loaders";

const SHOW_FOR = 700;

// Saved data makes pages open instantly, so this keeps the loader visible for a
// moment on every page. Slower pages then continue with their own loader.
const PageLoader = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), SHOW_FOR);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const isArabic = i18next.language === "ar";
  return (
    <div
      className={`fixed inset-0 z-[60] bg-white ${
        isArabic ? "md:right-[20%]" : "md:left-[20%]"
      }`}
    >
      <Loader />
    </div>
  );
};

export default PageLoader;
