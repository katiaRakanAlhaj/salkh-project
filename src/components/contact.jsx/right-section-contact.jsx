import i18next from "i18next";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import instance from "../../data/instance";
import "./contact.style.css";
const RightSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast.error(t("Please fill in all required fields"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      toast.error(t("Please enter a valid email"));
      return;
    }

    setIsLoading(true);

    try {
      // The base URL and headers come from src/data/instance.js
      await instance.post("contact_form", formData);

      toast.success(t("data send successfully!"));
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        phone: "",
      });
    } catch (error) {
      console.error("Contact form failed:", error.response?.status ?? error.message);
      // The visitor's text stays in the form so they can try again.
      toast.error(t("Message not sent. Please try again"));
    } finally {
      setIsLoading(false); // Reset loading state after submission completes
    }
  };

  const { t } = useTranslation();
  const isArabic = i18next.language === "ar";
  const fieldClass =
    "w-full rounded-lg border border-[#dcdcdc] bg-white px-4 py-3 text-[var(--color-primary)] placeholder-[#767676] transition-colors duration-300 focus:border-[var(--color-secondary)] focus:outline-none";

  return (
    <div className="rounded-lg border border-[#ececec] bg-[#fafafa] p-4 md:p-8">
      <h2 className="text-[1.5rem] text-[var(--color-secondary)]">
        {t("Contact Form")}
      </h2>
      <div className="mt-4 md:mt-5 flex flex-col gap-y-3 md:gap-y-4">
        <input
          type="text"
          className={fieldClass}
          placeholder={t("Your Name*")}
          aria-label={t("Your Name*")}
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        <div className="flex gap-x-4">
          <input
            type="text"
            className={fieldClass}
            placeholder={t("Your Email*")}
            aria-label={t("Your Email*")}
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <input
          type="text"
          className={fieldClass}
          placeholder={t("Subject")}
          aria-label={t("Subject")}
          name="subject"
          value={formData.subject}
          onChange={handleChange}
        />
        <input
          type="text"
          className={fieldClass}
          placeholder={t("Phone")}
          aria-label={t("Phone")}
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <textarea
          className={`${fieldClass} h-[7rem] md:h-[9rem] resize-y`}
          placeholder={t("Message*")}
          aria-label={t("Message*")}
          name="message"
          value={formData.message}
          onChange={handleChange}
        />
        <button
          disabled={isLoading}
          className={`w-fit rounded-lg hover:bg-[#323232] transition-all duration-300 px-8 py-3 bg-[var(--color-secondary)] uppercase text-white h-full ${
            isArabic ? "" : "tracking-[0.2rem]"
          }`}
          onClick={handleSubmit}
          type="submit"
        >
          {isLoading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
              {t("Sending...")} {/* Change the button text to indicate loading */}
            </div>
          ) : (
            t("send message")
          )}
        </button>
        <ToastContainer />
      </div>
    </div>
  );
};

export default RightSection;