import React, { useContext, useState } from "react";
import "./SingleProject-style.css";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useFetchData from "../hooks/useFetchData";
import i18next from "i18next";
import { Modal } from "@mui/material";
import { MyContext } from "./store";
import useBodyScroll from "../hooks/useBodyScoll";
import Meta from "../pages/meta/meta";
import PagesBanner from "./PagesBanner";
import ErrorMessageNetwork from "./ErrorMessageNetwork/ErrorMessageNetwork";
const SingleProject = () => {
  const { id } = useParams();
  const {
    data: singleProjectData,
    isLoading: singleProjectLoading,
    error: singleProjectError,
  } = useFetchData(`project-id?id=${id}`);
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const handleOpen = (image) => {
    setSelectedImage(image);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setSelectedImage("");
  };
  const { t } = useTranslation();
  const { language } = useContext(MyContext);
  useBodyScroll(singleProjectLoading);
  const isArabic = i18next.language === "ar";
  if(singleProjectError){
    return(
      <ErrorMessageNetwork/>
    )
  }
  return (
    <>
      {language || singleProjectLoading ? (
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-gray-500"></div>
        </div>
      ) : singleProjectError ? null : (
        <>
       <Meta/>
          <div className="data-bgd">
            <div key={Math.random()} className="full">
             <PagesBanner/>
              <div className="cont">
                <div className="product-title">
                  <h1
                    className={`text-[var(--color-secondary)] ${
                      isArabic ? "" : "tracking-[5px]"
                    } font-light text-[40px] ml-[2.4rem] ${
                      isArabic ? "pr-5" : "pl-5"
                    }`}
                  >
                    {singleProjectData?.title}
                  </h1>
                  <div className="flex md:flex-row">
                    <div className="product-description">
                      <p
                        className={`w-full text-justify text-[var(--color-primary)] md:w-[45rem] ml-[2.4rem] font-light text-[1.2rem] pt-[50px] ${
                          isArabic ? "pr-5" : "pl-5"
                        }`}
                      >
                        {singleProjectData?.description}
                      </p>
                    </div>
                    <div className="ml-[2.4rem] pl-[20px] pt-[2.5%] flex flex-col gap-[20px] ">
                      <p className="font-thin text-[1.5rem] text-[var(--color-primary)] mt-[1.6rem]">
                        <span className="text-[var(--color-secondary)] text-[1.5rem]">
                          {t("Year")}:
                        </span>{" "}
                        {singleProjectData?.year}
                      </p>
                      <p className="font-thin text-[1.5rem] text-[var(--color-primary)]">
                        <span className="text-[var(--color-secondary)] text-[1.5rem]">
                          {t("Company")}:
                        </span>{" "}
                        {singleProjectData?.company}
                      </p>
                      <p className="font-thin text-[1.5rem] text-[var(--color-primary)]">
                        <span className="text-[var(--color-secondary)] text-[1.5rem]">
                          {t("Project Name")}:
                        </span>{" "}
                        {singleProjectData?.project_name}
                      </p>
                      <p className="font-thin text-[1.5rem] text-[var(--color-primary)]">
                        <span className="text-[var(--color-secondary)] text-[1.5rem]">
                          {t("Location")}:
                        </span>{" "}
                        {singleProjectData?.location}
                      </p>
                    </div>
                  </div>
                  <div className="ml-[2.4rem] pl-[20px] pt-[100px] pr-[50px] grid md:grid-cols-3 sm:grid-cols-1 gap-4 gap-x-2 gap-y-4">
                    {singleProjectData?.image.map((img, index) => (
                      <div
                        className="group relative left-0 top-0 w-full h-full"
                        key={index}
                      >
                        <div className="md:w-[23vw] md:h-[28vh] sm:w-[60vw] sm:h-[60vh] bg-black/25 absolute opacity-100 pointer-events-none z-[100] group-hover:bg-black/70 group-hover:transition-all group-hover:duration-[270ms] group-hover:ease-[cubic-bezier(0.3,0.1,0.58,1)]"></div>
                        <div className="md:w-[23vw] md:h-[28vh] sm:w-[60vw] sm:h-[60vh] top-0 opacity-100 z-[99] overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.3,0.1,0.58,1)]">
                          <img
                            onClick={() => handleOpen(img)}
                            src={img}
                            alt="oamr"
                            className="md:w-[23vw] md:h-[28vh] sm:w-[60vw] sm:h-[60vh] relative top-0 left-0 z-[90] bg-cover bg-transparent transform scale-105 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.1]"
                          />
                        </div>
                      </div>
                    ))}
                    <Modal
                      sx={{
                        border: "none !important",
                      }}
                      open={open}
                      onClose={handleClose}
                    >
                      <div className="absolute flex items-center w-[70%] !h-[45rem] top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
                        <img
                          src={selectedImage}
                          alt="Full size"
                          className="size-full object-contain"
                        />
                      </div>
                    </Modal>
                  </div>
                  <hr className="mt-[2%]" />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SingleProject;
