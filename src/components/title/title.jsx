
import i18next from 'i18next';
const Title = ({ text, secondaryText }) => {
  const isArabic = i18next.language === "ar";
  return (
    <h1 className={`uppercase text-[2rem] md:text-[2.7rem] ${isArabic ? "" : "tracking-[0.5rem]"}`}>
      {isArabic ? (
        <>
          {text}<span className="text-[var(--color-secondary)]">{secondaryText}</span>
        </>
      ) : (
        <>
          {text} <span className="text-[var(--color-secondary)]">{secondaryText}</span>
        </>
      )}
    </h1>
  );
};
export default Title; 