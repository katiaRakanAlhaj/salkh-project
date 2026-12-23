import { FaWhatsapp } from "react-icons/fa6";
import i18next from "i18next";
import useFetchData from "../hooks/useFetchData";

// WhatsApp links need the full international number, so the button only appears
// when the dashboard phone starts with + or 00 (for example +971...).
const WhatsAppButton = () => {
  const { data: contactData } = useFetchData("contact_info");
  const isArabic = i18next.language === "ar";

  const phone = String(contactData?.[0]?.phone ?? "").trim();
  if (!/^(\+|00)/.test(phone)) return null;
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  if (digits.length < 8) return null;

  return (
    <a
      href={`https://wa.me/${digits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isArabic ? "تواصل معنا عبر واتساب" : "Chat on WhatsApp"}
      className={`fixed bottom-4 z-40 flex size-12 items-center justify-center rounded-full bg-[#25d366] text-[1.7rem] text-white shadow-lg transition-transform duration-300 hover:scale-105 md:bottom-8 ${
        isArabic ? "right-4 md:right-[calc(20%+2rem)]" : "left-4 md:left-[calc(20%+2rem)]"
      }`}
    >
      <FaWhatsapp />
    </a>
  );
};

export default WhatsAppButton;
