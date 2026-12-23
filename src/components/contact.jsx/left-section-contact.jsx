import { useTranslation } from "react-i18next";

const LeftSection = ({ contactInfoData }) => {
  const { t } = useTranslation();
  return (
    <div>
      {contactInfoData.map((info) => (
        <div key={info.id}>
          <h2 className="text-[1.5rem] text-[var(--color-secondary)]">
            {t("contact information")}
          </h2>
          <p className="mt-3 text-[1.2rem] text-[var(--color-primary)]">
            {info.title}
          </p>
          <p className="mt-2 whitespace-pre-line text-[1.1rem] font-light leading-relaxed text-[var(--color-primary)] opacity-80">
            {info.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default LeftSection;
