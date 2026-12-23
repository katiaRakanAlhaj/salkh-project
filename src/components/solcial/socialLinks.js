import { CiYoutube } from "react-icons/ci";
import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { LiaInstagram } from "react-icons/lia";

const PLATFORMS = [
  { name: "facebook", label: "Facebook", Icon: FaFacebookF },
  { name: "youtube", label: "YouTube", Icon: CiYoutube },
  { name: "instagram", label: "Instagram", Icon: LiaInstagram },
  { name: "x", label: "X", Icon: FaXTwitter },
];

// Returns the link entered in the dashboard, or "" when the field is null, empty
// or holds a placeholder such as "." instead of an address.
const toLink = (value) => {
  const text = String(value ?? "").trim();
  if (!/[^\s.]\.[^\s.]/.test(text)) return "";
  return /^https?:\/\//i.test(text) ? text : `https://${text}`;
};

// Only the platforms that have a link in the dashboard.
export const getSocialLinks = (socials) =>
  PLATFORMS.map((platform) => ({
    ...platform,
    href: toLink(socials?.[platform.name]),
  })).filter((platform) => platform.href);
