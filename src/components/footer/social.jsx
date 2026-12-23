
const Socials = ({ icon }) => {
  return (
    <div className="cursor-pointer group hover:border-[var(--color-secondary)]  transition-all duration-300 flex items-center justify-center md:size-[2.5rem] size-[3rem] border border-[#f4f4f4] rounded-full">
      {icon}
    </div>
  );
};

export default Socials;
