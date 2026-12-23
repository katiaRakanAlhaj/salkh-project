import { useTranslation } from "react-i18next";
import {
  PiEnvelopeSimpleLight,
  PiMapPinLight,
  PiPhoneLight,
} from "react-icons/pi";
import { hasPhone } from "../../utils/phone";

const DetailRow = ({ icon: Icon, label, children }) => (
  <li className="flex items-start gap-4 py-3 md:py-5">
    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[var(--color-secondary)] text-[1.5rem] text-[var(--color-secondary)]">
      <Icon aria-hidden="true" />
    </span>
    <div className="min-w-0 flex-1">
      <p className="text-[1rem] text-[var(--color-secondary)]">{label}</p>
      <div className="mt-1 break-words text-[1.1rem] font-light leading-relaxed text-[var(--color-primary)]">
        {children}
      </div>
    </div>
  </li>
);

const MiddleSection = ({ contactInfoData }) => {
  const { t } = useTranslation();
  const linkClass =
    "transition-colors duration-300 hover:text-[var(--color-secondary)]";

  return (
    <div className="mt-4 md:mt-6">
      {contactInfoData.map((info) => (
        <ul
          key={info.id}
          className="divide-y divide-[#ececec] border-t border-[#ececec]"
        >
          {hasPhone(info.phone) && (
            <DetailRow icon={PiPhoneLight} label={t("Phone")}>
              <a
                href={`tel:${info.phone.replace(/[^\d+]/g, "")}`}
                className={linkClass}
              >
                <bdi dir="ltr">{info.phone}</bdi>
              </a>
            </DetailRow>
          )}
          {info.email && (
            <DetailRow icon={PiEnvelopeSimpleLight} label={t("Email")}>
              <a href={`mailto:${info.email}`} className={linkClass}>
                <bdi>{info.email}</bdi>
              </a>
            </DetailRow>
          )}
          {info.address && (
            <DetailRow icon={PiMapPinLight} label={t("Address")}>
              {info.address}
            </DetailRow>
          )}
        </ul>
      ))}
    </div>
  );
};

export default MiddleSection;
