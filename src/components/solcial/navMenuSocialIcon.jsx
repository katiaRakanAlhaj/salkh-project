import { getSocialLinks } from "./socialLinks";

const NavMenuSocialIcons = ({ contact, className = "pb-10" }) => {
  const links = getSocialLinks(contact.socials);
  if (links.length === 0) return null;

  return (
    <div className={`flex justify-center relative px-[2rem] gap-2 ${className}`}>
      <div className="absolute w-[4.5rem] h-[1px] left-0 bg-white/30 top-[1.5rem] -mt-1 z-50"></div>
      {links.map(({ name, label, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="z-10 rounded-full border-white/30 size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)] transition-all duration-300"
        >
          <Icon
            size={name === "youtube" || name === "instagram" ? "1.5rem" : "1em"}
          />
        </a>
      ))}
      <div className="absolute w-[4.5rem] h-[1px] right-0 bg-white/30 top-[1.5rem] -mt-1 z-50"></div>
    </div>
  );
};

export default NavMenuSocialIcons;
