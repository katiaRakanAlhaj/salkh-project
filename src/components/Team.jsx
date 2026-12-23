import { useState } from "react";
import { Link } from "react-router-dom";
import i18next from "i18next";
import SocialIcons from "./solcial/socialIcon";

function Team({ teamsData, contactData }) {
  const [hoveredIndex, setHoveredIndex] = useState(null); // Track which image is hovered
  const isArabic = i18next.language == "ar";
  return (
    <div className="flex flex-col  justify-center overflow-hidden relative">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-0">
        {teamsData?.map((team, index) => (
          <div
            key={team.id}
            className="relative"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Link to={`/team/${team.id}`}>
              <img
                className="w-full aspect-square object-cover md:aspect-auto md:w-[22rem] md:h-[22rem]"
                src={team.image}
                alt={team.name}
              />
            </Link>
            <p
              className={`uppercase text-[1.2rem] text-center pt-4 md:pt-10 font-extralight ${
                isArabic ? "" : "tracking-0.25rem]"
              }`}
            >
              {team.name}
            </p>
            <p className="text-[1.1rem] pt-3 text-center font-extralight text-[var(--color-primary)]">
              {team.work}
            </p>
            <div
              className={`absolute transition-all duration-500  ${
                hoveredIndex === index ? "bottom-0" : "-bottom-[6rem]"
              } w-full flex flex-col items-center justify-center bg-[#f4f4f4] h-[6rem]`}
            >
              <p className="text-center">{team.study}</p>
              {contactData.map((contact, index) => (
                <div
                  key={index}
                  className="flex gap-x-2 mt-3 justify-center items-center"
                >
                  <SocialIcons contact={contact} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Team;
