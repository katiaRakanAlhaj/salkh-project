import "./service-in-home-style.css";
import i18next from "i18next";
import { Link } from "react-router-dom";
import Title from "../title/title";
import DOMPurify from 'dompurify';

function ServicesInHome({ servicesData }) {
  const isArabic = i18next.language === "ar";
  return (
    <div>
      <div className="px-4 md:px-[5rem] mt-10 md:mt-40">
      <Title text={isArabic ? "خدمات" : "Our"} secondaryText={isArabic ? "نا" : "Services"} />
        <div className="grid mt-4 md:mt-0 gap-4 md:gap-y-0 md:gap-x-16 sm:grid-cols-2 md:grid-cols-3">
          {servicesData?.map((serviceData) => (
            <SingleService
              key={serviceData.id}
              icon={serviceData.icon}
              title={serviceData.title}
              desc={serviceData.description}
              id={serviceData.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesInHome;

export function SingleService({ icon, title, desc, id }) {
  const isArabic = i18next.language === "ar";

  // Function to get plain text from HTML for length calculation
  const getPlainTextFromHTML = (html) => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    return tempDiv.textContent || tempDiv.innerText || '';
  };

  // Function to shorten HTML description
  const getShortenedDescription = (html) => {
    if (!html) return "";
    
    const plainText = getPlainTextFromHTML(html);
    const words = plainText.split(" ");
    
    if (words.length > 15) {
      // Get first 15 words from HTML while preserving HTML structure
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = html;
      const textNodes = [];
      
      // Extract text nodes
      const extractText = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          textNodes.push(node.textContent);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          Array.from(node.childNodes).forEach(extractText);
        }
      };
      
      extractText(tempDiv);
      const fullText = textNodes.join(' ');
      const wordsArray = fullText.split(' ');
      const shortenedWords = wordsArray.slice(0, 15).join(' ');
      
      // Replace the content with shortened version
      return shortenedWords + " ... ";
    }
    return html;
  };

 

  // Sanitize the description
  const sanitizedDesc = desc ? DOMPurify.sanitize(desc) : "";

  return (
   <Link to={`/service/${id}`}>
    <div
      className="relative h-full cursor-pointer hover:bg-[#f4f4f4] transition-all duration-500 group rounded-lg border border-[#ececec] p-5 md:h-auto md:rounded-none md:border-0 md:px-10 md:py-16"
      style={{ direction: isArabic ? "rtl" : "ltr" }}
    >
        <div>
          <img className="w-[3.5rem] md:w-[5rem]" src={icon} alt={title} />
        </div>
        <h1
          className={`text-[#272727] font-bold text-[1.1rem] uppercase mt-4 md:mt-8
          }`}
        >
          {title}
          <div className="rounded-xl h-[0.2rem] my-2 group-hover:w-full group-hover:bg-[var(--color-secondary)] transition-all duration-1000 w-[20%] bg-[#f4f4f4]"></div>
        </h1>
      
      <div className="leading-7 text-[var(--color-primary)]  font-light text-[1.1rem]">
        <div
          dangerouslySetInnerHTML={{
            __html: getShortenedDescription(sanitizedDesc),
          }}
        />
      </div>
      
      <div className="group-hover:text-[var(--color-secondary)]/50 transition-all duration-500 numb absolute right-4 font-extrabold bottom-0 text-[2.7rem] text-end ">
        {/* You might want to pass num as a prop if needed */}
      </div>
    </div>
   </Link>
  );
}