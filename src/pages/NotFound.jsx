import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import i18next from "i18next";
import Meta from "./meta/meta";
import PagesBanner from "../components/PagesBanner";

const NotFound = () => {
  const isArabic = i18next.language === "ar";
  return (
    <>
      <Meta title={isArabic ? "الصفحة غير موجودة" : "Page not found"} />
      <Helmet defer={false}>
        <meta name="robots" content="noindex" />
      </Helmet>
      <PagesBanner />
      <section className="flex flex-col items-center px-4 py-8 text-center md:py-12">
        <p className="text-[5rem] leading-none text-[var(--color-secondary)] md:text-[7rem]">
          404
        </p>
        <h1 className="mt-4 text-[1.7rem] text-[var(--color-primary)] md:text-[2.2rem]">
          {isArabic ? "الصفحة غير موجودة" : "Page not found"}
        </h1>
        <p className="mt-2 text-[1.1rem] text-[var(--color-primary)] opacity-70">
          {isArabic
            ? "ربما تغيّر رابط الصفحة أو لم تعد متاحة."
            : "The page may have moved or is no longer available."}
        </p>
        <Link
          to="/"
          className="mt-6 rounded-lg bg-[var(--color-secondary)] px-8 py-3 text-white transition-colors duration-300 hover:bg-[#323232]"
        >
          {isArabic ? "العودة إلى الرئيسية" : "Back to home"}
        </Link>
      </section>
    </>
  );
};

export default NotFound;
