import i18next from "i18next";

const BottomSection = ({ contactInfoData }) => {
  const isArabic = i18next.language === "ar";
  return (
    <div className="mt-6 md:mt-14">
      {contactInfoData?.map(
        (contact) =>
          contact.location && (
            <iframe
              key={contact.id}
              title={isArabic ? "موقعنا على الخريطة" : "Our location on the map"}
              src={contact.location}
              allowFullScreen
              loading="lazy"
              className="h-[16rem] sm:h-[20rem] w-full rounded-lg grayscale transition-all duration-700 hover:grayscale-0 md:h-[28rem]"
            />
          )
      )}
    </div>
  );
};

export default BottomSection;
