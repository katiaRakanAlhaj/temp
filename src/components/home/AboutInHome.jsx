import { Fade } from "react-awesome-reveal";
import i18next from "i18next";
function AboutInHome({ aboutData }) {
  const isArabic = i18next.language == "ar";
  return (
    <>
      {aboutData?.map((about) => (
        <div key={about.id}>
          <Fade triggerOnce duration={1000} direction="up">
            <div className="container  flex md:flex-row flex-col items-start  px-[1rem] md:px-[5rem]">
              <div className="">
                <h1
                  className={`uppercase text-[2.7rem] ${
                    isArabic ? "" : "tracking-[0.5rem]"
                  }`}
                >
                  {isArabic ? (
                    <>
                      من{" "}
                      <span className="text-[var(--color-secondary)]">نحن</span>
                    </>
                  ) : (
                    <>
                      about{" "}
                      <span className="text-[var(--color-secondary)]">us</span>
                    </>
                  )}
                </h1>
                <p className={`w-full text-justify md:w-[40rem] text-[var(--color-primary)] text-[1.2rem] md:mt-5 ${isArabic?'ml-[2rem]':'mr-[2rem]'} mt-5`}>
                  {about.description}
                </p>
              </div>
              <div className="relative md:w-[80rem] md:h-[23rem]">
                <div className="md:w-[28rem] md:h-[23rem] border-[1px] border-[#f4f4f4] absolute -left-5 mt-[5.8rem] -z-10"></div>
                <img
                  className="transition-all duration-700 hover:scale-95 md:mt-[7rem] mt-5 w-full h-full rounded-lg"
                  src={about.image}
                  alt=""
                />
              </div>
            </div>
          </Fade>
        </div>
      ))}
    </>
  );
}

export default AboutInHome;
