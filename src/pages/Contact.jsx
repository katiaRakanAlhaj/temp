import { Fade } from "react-awesome-reveal";
import ScrollToTop from "../components/ScrollToTop";
import i18next from "i18next";
import { useContext } from "react";
import PagesBanner from "../components/PagesBanner";
import useFetchData from "../hooks/useFetchData";
import { MyContext } from "../components/store";
import useBodyScroll from "../hooks/useBodyScoll";
import "react-toastify/dist/ReactToastify.css";
import LeftSection from "../components/contact.jsx/left-section-contact";
import RightSection from "../components/contact.jsx/right-section-contact";
import MiddleSection from "../components/contact.jsx/middle-section-contact";
import BottomSection from "../components/contact.jsx/bottom-section-contact";
import Meta from "../pages/meta/meta";
import Loaders from "../components/loader/loaders";
import ErrorMessageNetwork from "../components/ErrorMessageNetwork/ErrorMessageNetwork";
function Contact() {
  const isArabic = i18next.language === "ar";
  const {
    data: contactInfoData,
    isLoading: contactLoading,
    error: contactError,
  } = useFetchData("contact_info");
  const { language } = useContext(MyContext);
  useBodyScroll(contactLoading);
  if (language || contactLoading) {
    return (
     <Loaders/>
    );
  }
  if (contactError) {
    return <ErrorMessageNetwork/>;
  }

  return (
    <>
      <Meta />
      <ScrollToTop />
      <PagesBanner />
      <h1
        className={`uppercase px-[5rem] md:text-[2.7rem] text-[2rem] ${
          isArabic ? "" : "tracking-[0.5rem]"
        }`}
      >
        {isArabic ? (
          <>
            تواصل <span className="text-[var(--color-secondary)]">معنا</span>
          </>
        ) : (
          <>
            contact <span className="text-[var(--color-secondary)]">us</span>
          </>
        )}
      </h1>
      <div className="px-[5rem] gap-x-[3rem] grid md:grid-cols-3 sm:grid-cols-1 sm:gap-4 mt-10">
        <Fade
          triggerOnce
          direction="right"
          fraction={0}
          cascade
          damping={0.3}
          duration={500}
        >
          <LeftSection contactInfoData={contactInfoData} />
          <MiddleSection contactInfoData={contactInfoData} />
          <RightSection />
        </Fade>
        <BottomSection contactInfoData={contactInfoData} />
      </div>
    </>
  );
}

export default Contact;
