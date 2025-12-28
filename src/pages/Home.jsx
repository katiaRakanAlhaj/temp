import React, { useContext } from "react";
import SwiperHome from "../components/home/SwiperHome";
import AboutInHome from "../components/home/AboutInHome";
import ServicesInHome from "../components/home/ServicesInHome";
import ScrollToTop from "../components/ScrollToTop";
import ProjectsHome from "../components/home/ProjectsHome";
import useFetchData from "../hooks/useFetchData";
import { MyContext } from "../components/store";
import useBodyScroll from "../hooks/useBodyScoll"; // Import the hook
import Meta from "./meta/meta";
import Loader from "../components/loader/loaders";
import ErrorMessageNetwork from "../components/ErrorMessageNetwork/ErrorMessageNetwork";
function Home() {
  const {
    data: swiperHomeData,
    isLoading: swiperHomeLoading,
    error: swiperHomeError,
  } = useFetchData("slider");
  const {
    data: aboutData,
    isLoading: loadingAboutData,
    error: aboutError,
  } = useFetchData("about");
  const {
    data: projectsData,
    isLoading: loadingProjects,
    error: errorProjects,
  } = useFetchData("get-all-projects");
  const {
    data: servicesData,
    isLoading: servicesLoading,
    error: servicesError,
  } = useFetchData("services");
  const { language } = useContext(MyContext);
  const isLoadingCombined =
    loadingProjects || swiperHomeLoading || loadingAboutData || servicesLoading;
  const errorCombined =
    errorProjects || swiperHomeError || aboutError || servicesError;

  // Use the custom hook to manage body scroll
  useBodyScroll(isLoadingCombined);

  if (language || isLoadingCombined) {
    return <Loader />;
  }
  if (errorCombined) {
    return (
      <ErrorMessageNetwork/>
    );
  }
  return (
    <>
      <Meta />
      <ScrollToTop />
      <SwiperHome swiperHomeData={swiperHomeData} />
      <AboutInHome aboutData={aboutData} />
      <ProjectsHome projectsData={projectsData} />
      <ServicesInHome servicesData={servicesData} />
    </>
  );
}
export default Home;
