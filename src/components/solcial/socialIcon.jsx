import Socials from "../footer/social";
import { getSocialLinks } from "./socialLinks";

const SocialIcons = ({ contact }) => {
  const links = getSocialLinks(contact.socials);
  if (links.length === 0) return null;

  return (
    <div className="flex justify-center gap-x-4 md:mt-0 mt-4">
      {links.map(({ name, label, href, Icon }) => (
        <Socials
          key={name}
          icon={
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Icon className="group-hover:text-[var(--color-secondary)] transition-all duration-300 size-[1.2rem] md:size-[0.9rem] text-[var(--color-primary)]" />
            </a>
          }
        />
      ))}
    </div>
  );
};

export default SocialIcons;
