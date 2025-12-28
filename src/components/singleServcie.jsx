import React, { useContext, useRef, useCallback } from "react";
import "./SingleProject-style.css";
import { useParams } from "react-router-dom";
import useFetchData from "../hooks/useFetchData";
import i18next from "i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { EffectFade, Autoplay } from "swiper/modules";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import { MyContext } from "./store";
import PagesBanner from "./PagesBanner";
import useBodyScroll from "../hooks/useBodyScoll";
import Loaders from "../components/loader/loaders";
import Meta from "../pages/meta/meta";
import { FaRegCircle } from "react-icons/fa6";
import ErrorMessageNetwork from "./ErrorMessageNetwork/ErrorMessageNetwork";

const Service = () => {
  const { id } = useParams();
  const {
    data: singleServiceData,
    error: singleServiceError,
    isLoading: singleServiceLoading,
  } = useFetchData(`service-id?id=${id}`);
  const isArabic = i18next.language === "ar";
  const sliderRef = useRef(null);
  const { language } = useContext(MyContext);
  useBodyScroll(singleServiceLoading);

  const handlePrev = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);
if(singleServiceError){
  return(
    <ErrorMessageNetwork/>
  )
}
  return (
    <>
      {language || singleServiceLoading ? (
        <Loaders />
      )  : (
        <>
          <Meta />
          <PagesBanner />
          <div className="flex md:flex-row max-sm:flex-col w-[100%]">
            <div className="md:pl-10 pl-3">
              <div className="product-title">
                <h1
                  className={`text-[var(--color-secondary)] font-light text-[2.5rem] px-[2rem] ${
                    isArabic ? "" : "tracking-[0.2rem]"
                  }`}
                >
                  {singleServiceData?.title}
                </h1>
                <div className="flex flex-row flex-wrap">
                  <div className="product-description">
                    <p
                      className={`md:w-[45rem] text-justify px-[2rem] font-light text-[var(--color-primary)] mt-[2rem] mr-[2rem] text-[1.2rem] ${
                        isArabic ? "" : "tracking-[0.1rem]"
                      } `}
                    >
                      {singleServiceData?.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <Swiper
              ref={sliderRef}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              slidesPerView={1}
              className="mySwiper mt-[1rem] w-[100%]"
              pagination={{ clickable: true }}
              modules={[EffectFade, Autoplay]}
            >
              {singleServiceData?.image?.map((imgObj, index) => (
                <SwiperSlide key={index}>
                  <img
                    className="md:h-[45vh] h-[40vh] px-[1rem] object-cover"
                    src={imgObj} // Construct the full URL
                    alt="Gallery"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Navigation Arrows */}
          <div className={`mt-[1rem]  flex justify-center items-center text-center mx-2 ${isArabic?"md:pr-[40rem]":"md:pl-[50rem]"}`}>
            <FaRegCircle
              size={"10px"}
              className="mx-2 cursor-pointer hover:text-[var(--color-secondary)] text-[var(--color-primary)] transition-all duration-300"
              onClick={handlePrev}
            />
            <FaRegCircle
              size={"10px"}
              className="cursor-pointer hover:text-[var(--color-secondary)] text-[var(--color-primary)] transition-all duration-300"
              onClick={handleNext}
            />
          </div>
        </>
      )}
    </>
  );
};

export default Service;