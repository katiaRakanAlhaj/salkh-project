import { useTranslation } from "react-i18next";
import { Fragment } from "react";
import i18next from "i18next";
import { hasPhone } from "../../utils/phone";

const BottomFooter = ({contactData}) => {
    const { t } = useTranslation();
    return (
      <div className="md:px-[5rem] px-4 py-5 md:py-[3rem] gap-x-4 gap-y-2 md:gap-y-0 md:gap-x-14 w-full grid sm:grid-cols-2 md:grid-cols-3 mt-6 md:mt-[5rem]">
        {contactData.map((contact) => (
          <Fragment key={contact.id}>
            {hasPhone(contact.phone) && <div
              style={{
                fontFamily:
                  i18next.resolvedLanguage === "en"
                    ? `Oswald, sans-serif`
                    : "Noto Kufi Arabic, sans-serif",
              }}
            >
              <p className="my-1 md:my-2 text-[var(--color-secondary)]  text-[1.1rem] md:text-[1.3rem] font-bold">
                {t("Phone")}
              </p>
              <p className="text-[var(--color-primary)] text-[1.1rem] md:text-[1.3rem] font-light">
                {contact.phone}
              </p>
            </div>}
            <div>
              {" "}
              <div>
                <p className="my-1 md:my-2 text-[var(--color-secondary)] text-[1.1rem] md:text-[1.3rem] font-bold">
                  {t("Email")}
                </p>
                <p className="text-[var(--color-primary)] font-light text-[1.1rem] md:text-[1.3rem]">
                  {contact.email}
                </p>
              </div>
            </div>
            <div>
              <div>
                <p className="my-1 md:my-2 text-[var(--color-secondary)]  text-[1.1rem] md:text-[1.3rem] font-bold">
                  {t("Our Address")}
                </p>
                <p className="text-[var(--color-primary)] text-[1.1rem] md:text-[1.3rem] font-light">
                  {contact.address}
                </p>
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    );
  };
export default BottomFooter  