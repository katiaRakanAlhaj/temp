import React, { useState } from "react";
import "./service-in-home-style.css";
import i18next from "i18next";
import { Link } from "react-router-dom";
import Title from "../title/title";
function ServicesInHome({ servicesData }) {
  const isArabic = i18next.language === "ar";
  return (
    <div>
      <div className="px-[1rem] md:px-[5rem] md:mt-40">
      <Title text={isArabic ? "خدمات" : "Our"} secondaryText={isArabic ? "نا" : "Services"} />
        <div className="grid md:gap-y-0 gap-y-5 md:grid-cols-3 gap-x-16">
          {servicesData?.map((serviceData) => (
            <SingleService
              key={serviceData.id}
              icon={serviceData.icon}
              title={serviceData.title}
              desc={serviceData.description} // Ensure this is defined
              id={serviceData.id} // Pass ID for the link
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
  const [isFullDescriptionVisible, setFullDescriptionVisible] = useState(false);

  // Function to shorten the description
  const getShortenedDescription = (description) => {
    if (!description) return ""; // Return empty string if description is undefined
    const words = description.split(" ");
    if (words.length > 15) {
      return words.slice(0, 15).join(" ") + " ... ";
    }
    return description;
  };

  // Function to handle description click
  const handleDescriptionClick = (event) => {
    console.log("Description clicked"); // Debugging line
    event.stopPropagation(); // Prevent the click event from bubbling up
    setFullDescriptionVisible(!isFullDescriptionVisible); // Toggle full description
  };

  return (
    <div
      className="relative cursor-pointer hover:bg-[#f4f4f4] transition-all duration-500 group px-10 py-16"
      style={{ direction: isArabic ? "rtl" : "ltr" }}
    >
      <Link to={`/service/${id}`}>
        <div>
          <img className="w-[5rem]" src={icon} alt={title} />
        </div>
        <h1
          className={`text-[#272727] font-light text-[1.1rem] uppercase mt-8 ${
            isArabic ? "" : "tracking-[0.3rem]"
          }`}
        >
          {title}
          <div className="rounded-xl h-[0.2rem] my-2 group-hover:w-full group-hover:bg-[var(--color-secondary)] transition-all duration-1000 w-[20%] bg-[#f4f4f4]"></div>
        </h1>
      </Link>
      <p className="leading-7 text-[var(--color-primary)]">
        {isFullDescriptionVisible ? (
          <>
            {desc}{" "}
            <span
              className="text-[var(--color-secondary)] cursor-pointer"
              onClick={handleDescriptionClick} // Call the function to toggle description
            >
              {isArabic ? "اخفاء " : "hide."}
            </span>
          </>
        ) : (
          <>
            {getShortenedDescription(desc)}
            {!isFullDescriptionVisible &&
              desc &&
              desc.split(" ").length > 15 && (
                <span
                  className="text-[var(--color-secondary)] cursor-pointer"
                  onClick={(event) => {
                    event.stopPropagation(); // Prevent link from being triggered
                    handleDescriptionClick(event); // Call the function to toggle description
                  }}
                >
                  {isArabic ? "عرض المربد" : "etc."}{" "}
                  {/* Conditional rendering */}
                </span>
              )}
          </>
        )}
      </p>
      <div className="group-hover:text-[var(--color-secondary)]/50 transition-all duration-500 numb absolute right-4 font-extrabold bottom-0 text-[2.7rem] text-end ">
        {/* You might want to pass num as a prop if needed */}
      </div>
    </div>
  );
}
