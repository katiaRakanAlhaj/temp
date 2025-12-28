import { Link } from "react-router-dom";
import i18next from "i18next";
import useFetchData from "../../hooks/useFetchData";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { useContext } from "react";
import { MyContext } from "../store";
import useBodyScroll from "../../hooks/useBodyScoll";
import Meta from "../../pages/meta/meta";
import Loaders from "../../components/loader/loaders";
import PagesBanner from "../PagesBanner";
import ErrorMessageNetwork from "../ErrorMessageNetwork/ErrorMessageNetwork";
const Projects_page = () => {
  const isArabic = i18next.language === "ar";
  const {
    data: projectsData,
    isLoading: projectsLoading,
    error: projectsError,
  } = useFetchData("get-all-projects");
 const getShortenedText = (text) => {
    if (typeof text !== "string") {
      return "";
    }
    const words = text.split(" ");
    if (words.length > 2) {
      return `${words[0]} ${words[1]}...`;
    }
    return text;
  };

  const truncateTitle = (title) => {
    if (typeof title !== "string") {
      return "";
    }
    if (title.length > 30) {
      return `${title.substring(0, 30)}...`;
    }
    return title;
  };
  const { language } = useContext(MyContext);
  useBodyScroll(projectsLoading);
if(projectsError){
  return(
    <ErrorMessageNetwork/>
  )
}
  return (
    <>
      {language || projectsLoading ? (
    <Loaders/>
      ) : projectsError ? null : (
        <>      
    <Meta/>
          <PagesBanner/>
          <div className="uppercase text-[40px] font-normal relative leading-[1.2] ml-[2.4rem] pl-5 px-[5rem]">
            <h1
              className={`uppercase text-[2rem] md:text-[2.7rem] ${
                isArabic ? "" : "tracking-[0.5rem]"
              }`}
            >
              {isArabic ? (
                <>
                  مشاريع
                  <span className="text-[var(--color-secondary)]">نا</span>
                </>
              ) : (
                <>
                  Our{" "}
                  <span className="text-[var(--color-secondary)]">
                    projects
                  </span>
                </>
              )}
            </h1>
          </div>
          <div className="grid md:grid-cols-2 gap-x-4 sm:grid-cols-1 items-center px-7">
            {projectsData.map((projectData) => (
              <div className=" pt-[50px]" key={projectData.id}>
                <div className="group inline-block relative w-full">
                  <img
                    src={
                      projectData.image && projectData.image.length > 0
                        ? projectData.image[0]
                        : ""
                    }
                    alt=""
                    className="w-full h-[50vh] object-cover" // Maintain aspect ratio of images
                  />
                  <div
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 top-[70%] left-1/2 text-[1.5rem] font-light pointer-events-none transition-all duration-1000 ease-in-out z-20 group-hover:top-[55%] ${
                      isArabic ? "" : "tracking-[5px]"
                    }`}
                  >
                    <p className="text-[var(--color-secondary)] whitespace-nowrap text-ellipsis">
                    {truncateTitle(projectData.title)}
                    </p>
                    <p className="text-[1rem] text-white">
                      {getShortenedText(projectData.description)}
                    </p>
                  </div>
                  <div className="absolute top-[85%] left-1/2 transform -translate-x-1/2 h-[0.25px] w-[20%] bg-[rgb(180,180,180)] z-30 transition-[top,padding] duration-1000 ease-in-out group-hover:top-[75%] group-hover:px-[45%]"></div>
                  <div className="text-[2.5rem] text-white cursor-pointer absolute transition-color duration-500 ease-in-out top-[100%] left-[50%] z-[4] group-hover:top-[75%]">
                    <Link to={`/project/${projectData.id}`}>
                      {isArabic ? <GoArrowLeft /> : <GoArrowRight />}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default Projects_page;