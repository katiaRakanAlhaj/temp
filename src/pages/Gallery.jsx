import React, { useContext, useState } from "react";
import { Modal } from "@mui/material";
import { styled } from "@mui/system";
import PagesBanner from "../components/PagesBanner";
import { Fade } from "react-awesome-reveal";
import useFetchData from "../hooks/useFetchData";
import { MyContext } from "../components/store";
import useBodyScroll from "../hooks/useBodyScoll";
import i18next from "i18next";
import Meta from "../pages/meta/meta"
import Loaders from  "../components/loader/loaders";
import ErrorMessageNetwork from "../components/ErrorMessageNetwork/ErrorMessageNetwork";
const StyledImage = styled("img")(({ theme }) => ({
  width: "95%",
  height: "100%",
  border: "none",
  borderRadius: theme.shape.borderRadius,
  cursor: "pointer",
  transition: "transform 0.3s",
  "&:hover": {
    transform: "scale(1.05)",
  },
  backgroundColor: "transparent",
  backgroundSize: "cover",
}));

const Gallery = () => {
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const {
    data: galleriesData,
    isLoading: galleriesLoading,
    error: galleriesError,
  } = useFetchData("gallery");

  const handleOpen = (image) => {
    setSelectedImage(image);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage("");
  };
  const isArabic = i18next.language === "ar";
  const { language } = useContext(MyContext);

  useBodyScroll(galleriesLoading);
  if (galleriesError) return(
    <ErrorMessageNetwork/>
  )
  return (
    <>
      {language || galleriesLoading ? (
      <Loaders/>
      ) : galleriesError ? null : (
        <>
     <Meta/>
          <PagesBanner />
          <Fade duration={1000} cascade damping={0.5}>
            <h1
              className={`uppercase text-[2.7rem] px-[5rem] mb-[1rem] ${
                isArabic ? "" : "tracking-[0.5rem]"
              }`}
            >
              {isArabic ? (
                <>
                  المع<span className="text-[var(--color-secondary)]">رض</span>
                </>
              ) : (
                <>
                  Gall<span className="text-[var(--color-secondary)]">ery</span>
                </>
              )}
            </h1>
            <div className="px-[5rem] grid md:grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-5">
              {galleriesData.map((galleryData) => (
                <StyledImage
                  key={galleryData.id}
                  src={galleryData.image}
                  onClick={() => handleOpen(galleryData.image)}
                />
              ))}
            </div>
          </Fade>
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
        </>
      )}
    </>
  );
};

export default Gallery;
