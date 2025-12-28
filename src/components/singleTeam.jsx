import React, { useContext } from "react";
import i18next from "i18next";
import useFetchData from "../hooks/useFetchData";
import { useParams } from "react-router-dom";
import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { LiaInstagram } from "react-icons/lia";
import { MyContext } from "./store";
import PagesBanner from "./PagesBanner";
import useBodyScroll from "../hooks/useBodyScoll";
import Meta from "../pages/meta/meta";
const SingleTeam = () => {
  const { id } = useParams();
  const {
    data: teamData,
    isLoading: singleTeamLoading,
    error: singleTeamError,
  } = useFetchData(`team-id?id=${id}`);
  const isArabic = i18next.language === "ar";
  const { data: contactData } = useFetchData("contact_info");  
  const { language } = useContext(MyContext);
  useBodyScroll(singleTeamLoading);

  return (
    <>
      {language || singleTeamLoading ? (
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-gray-500"></div>
        </div>
      ) : singleTeamError ? null : (
        <>
          <Meta/>
          <PagesBanner />
          <div className="cont">
            <h1
              className={`uppercase text-[2.7rem] px-8 mb-2 ${
                isArabic ? "" : "tracking-[0.5rem]"
              }`}
            >
              {isArabic ? (
                <>
                  تفاصيل <span className="text-[var(--color-secondary)]">الفريق</span>
                </>
              ) : (
                <>
                  team <span className="text-[var(--color-secondary)]">details</span>
                </>
              )}
            </h1>
            <div className="flex md:flex-row max-sm:flex-col px-8">
              <div className="flex-shrink-0 w-full md:w-5/12">
                <img
                  src={teamData.image}
                  className="w-full h-auto" // Ensure the image is responsive
                  alt="Team Image"
                />
              </div>
              <div className="bg-[#f8f9fa] px-6">
                <div className="flex flex-col w-full md:w-7/12 md:mt-10 gap-2">
                  <p
                    className={`text-[#272727] text-[30px] font-light uppercase ${
                      isArabic ? "" : "tracking-[0.2rem]"
                    } whitespace-nowrap`} // Add this class to prevent wrapping
                  >
                    {teamData.name}
                  </p>
                  <p
                    className={`text-[var(--color-primary)] text-[15px] font-light ${
                      isArabic ? "" : "tracking-[0.2rem]"
                    }`}
                  >
                    {teamData.study}
                  </p>
                  <p
                    className={`text-[var(--color-primary)] text-[15px] font-light ${
                      isArabic ? "" : "tracking-[0.2rem]"
                    }`}
                  >
                    {teamData.work}
                  </p>
                  <p
                    className={`text-[var(--color-primary)] text-[15px] mt-[1.5rem] font-light ${
                      isArabic ? "" : "tracking-[0.1rem]"
                    }`}
                  >
                    {teamData.description}
                  </p>
                  {contactData.map((contact, index) => (
                    <div className="flex mt-[2rem] gap-2 " key={index}>
                      <div className="rounded-full border-[#9b9999] size-[2.5rem] flex items-center justify-center border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
                        {contact.socials.facebook && (
                          <a
                            href={`${contact.socials.facebook}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="z-10 cursor-pointer text-[#9b9999] hover:text-[var(--color-secondary)] transition-all duration-300 "
                          >
                            <FaFacebookF />
                          </a>
                        )}
                      </div>
                      <div className="rounded-full border-[#9b9999] size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
                        {contact.socials.instagram && (
                          <a
                            href={`${contact.socials.instagram}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="z-10 cursor-pointer text-[#9b9999] hover:text-[var(--color-secondary)] transition-all duration-300"
                          >
                            <LiaInstagram size={"1.5rem"} />
                          </a>
                        )}
                      </div>
                      <div className="rounded-full border-[#9b9999] size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
                        {contact.socials.x && (
                          <a
                            href={`${contact.socials.x}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="z-10 cursor-pointer text-[#9b9999] hover:text-[var(--color-secondary)] transition-all duration-300"
                          >
                            <FaXTwitter />
                          </a>
                        )}
                      </div>
                      <div className="absolute w-[4.5rem] h-[1px] right-0 bg-white/30 top-[1.5rem] -mt-1 z-50 hover:border-[var(--color-secondary)]"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SingleTeam;
