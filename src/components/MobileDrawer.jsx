import * as React from "react";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { NavLink, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import { LiaInstagram } from "react-icons/lia";
import i18next from "i18next";
import { useTranslation } from "react-i18next";
import useFetchData from "../hooks/useFetchData";
import { CiYoutube } from "react-icons/ci";
export default function TemporaryDrawer() {
  const items = [
    { title: "home", link: "/" },
    { title: "about", link: "/about" },
    { title: "services", link: "/services" },
    { title: "Projects", link: "/projects" },
    { title: "gallery", link: "/gallery" },
    { title: "contact", link: "/contact" },
  ];

  const { pathname } = useLocation();
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };
  const { t } = useTranslation();
  const handleChange = () => {
    if (i18next.language === "ar") {
      i18next.changeLanguage("en");
      localStorage.setItem("language", "en");
      window.location.reload();
    } else {
      i18next.changeLanguage("ar");
      localStorage.setItem("language", "ar");
      window.location.reload();
    }
  };
  const isArabic = i18next.language == "ar";
  const { data: sidebarData } = useFetchData("sidebar");
  const { data: contactData } = useFetchData("contact_info");

  const DrawerList = (
    <Box
      sx={{
        scrollbarWidth: "none",
        backgroundImage: ` linear-gradient(to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),url(${sidebarData.image})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "scroll",
        width: "19rem",
      }}
      onClick={toggleDrawer(false)}
      className=" overflow-x-hidden  bottom-0 left-0 top-0 "
    >
      <div
        className="w-full h-[10vh] flex flex-col justify-between relative"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <div className="flex flex-col mt-[2rem] justify-center items-center">
          {sidebarData.map((sidebar) => (
            <div
              key={sidebar.id}
              className="flex justify-center flex-col items-center gap-y-5 py-3"
            >
              <img
                className="object-contain w-[5rem]"
                src={sidebar.logo}
                alt="Logo"
              />
              <h1
                className={`text-[1.5rem] text-[var(--color-secondary)]  mt-[0.6rem] uppercase ${
                  isArabic ? "" : "tracking-[0.2rem]"
                }`}
              >
                {sidebar.title}
              </h1>
              <p
                className={`text-[0.8rem] text-white text-center font-light uppercase ${
                  isArabic ? "" : "tracking-[0.2rem]"
                }`}
              >
                {sidebar.description}
              </p>
            </div>
          ))}
        </div>
        <div className="px-[2rem] flex flex-col gap-y-8 items-start justify-center z-10  ">
          {items.map((item, idx) => (
            <div className=" relative">
              <NavLink
                to={item?.link}
                className={` uppercase hover:text-[var(--color-secondary)] font-extralight  text-[1rem] ${
                  pathname === item.link
                    ? "text-[var(--color-secondary)]"
                    : "text-white"
                } ${isArabic ? "" : "tracking-[0.2rem]"}  `}
              >
                {t(item.title)}
              </NavLink>
              <div className="absolute w-[15rem] h-[0.01rem] -bottom-2 bg-white/20"></div>
            </div>
          ))}
          <div className="flex items-center justify-center text-center ">
            <label
              className={`relative inline-flex items-center cursor-pointer ${
                isArabic ? "gap-5" : "gap-2"
              }`}
            >
              {isArabic ? (
                <>
                  <span
                    className={`text-white uppercase font-light hover:text-[var(--color-secondary)] ${
                      isArabic ? "" : "tracking-[0.3rem]"
                    }`}
                  >
                    {t("arabic")}
                  </span>
                  <input
                    type="checkbox"
                    className="sr-only"
                    onChange={handleChange}
                    checked={i18next.language === "ar"}
                  />
                  <div className="w-[50px] h-6 bg-transparent border border-gray-300 opacity-1 rounded-full flex items-center justify-between p-1 transition-colors duration-200">
                    <div className="flex items-center">
                      <div
                        className={`flex items-center bg-gray-600 justify-center text-center w-4 h-4 rounded-full transition-transform duration-200`}
                      ></div>
                    </div>
                  </div>
                  <span
                    className={`text-white uppercase font-light hover:text-[var(--color-secondary)] ${
                      isArabic ? "" : "tracking-[0.3rem]"
                    }`}
                  >
                    {t("english")}
                  </span>
                </>
              ) : (
                <>
                  <span
                    className={`text-white uppercase font-light  hover:text-[var(--color-secondary)] ${
                      isArabic ? "" : "tracking-[0.3rem]"
                    }`}
                  >
                    {t("english")}
                  </span>
                  <input
                    type="checkbox"
                    className="sr-only"
                    onChange={handleChange}
                    checked={i18next.language === "ar"}
                  />
                  <div className="w-[50px] h-6 bg-transparent border border-gray-300 opacity-1 rounded-full flex items-center justify-between p-1 transition-colors duration-200">
                    <div className="flex items-center">
                      <div
                        className={`flex items-center bg-gray-600 justify-center text-center w-4 h-4 rounded-full transition-transform duration-200`}
                      ></div>
                    </div>
                  </div>
                  <span style={{fontFamily:'Noto Kufi Arabic, sans-serif'}}
                    className={`text-white uppercase font-light mx-[0.5rem] hover:text-[var(--color-secondary)] ${
                      isArabic ? "" : "tracking-[0.3rem]"
                    }`}
                  >
                    {t("arabic")}
                  </span>
                </>
              )}
            </label>
          </div>
        </div>
        {contactData.map((contact, index) => (
          <div className="flex justify-center relative px-[2rem] pb-10 gap-2 max-sm:mt-[2rem]">
            <div className="absolute w-[4.5rem] h-[1px] left-0 bg-white/30 top-[1.5rem] -mt-1 z-50"></div>
            <div className="rounded-full border-white/30 size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
              {contact.socials.facebook && (
                <a
                  href={`${contact.socials.facebook}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="z-10 cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
                >
                  <FaFacebookF />
                </a>
              )}
            </div>
            <div className="rounded-full border-white/30 size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
              {contact.socials.youtube && (
                <a
                  href={`${contact.socials.youtube}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="z-10 cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
                >
                  <CiYoutube size={"1.5rem"} />
                </a>
              )}
            </div>
            <div className="rounded-full border-white/30 size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
              {contact.socials.instagram && (
                <a
                  href={`${contact.socials.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="z-10 cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
                >
                  <LiaInstagram size={"1.5rem"} />
                </a>
              )}
            </div>
            <div className="rounded-full border-white/30 size-[2.5rem] flex items-center justify-center text-white border-[0.1rem] hover:border-[var(--color-secondary)] transition-all duration-300">
              {contact.socials.x && (
                <a
                  href={`${contact.socials.x}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="z-10 cursor-pointer hover:text-[var(--color-secondary)] transition-all duration-300"
                >
                  <FaXTwitter />
                </a>
              )}
            </div>
            <div className="absolute w-[4.5rem] h-[1px] right-0 bg-white/30 top-[1.5rem] -mt-1 z-50 hover:border-[var(--color-secondary)]"></div>
          </div>
        ))}
      </div>
      <div className="h-10"></div>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="2313.675"
        height="626"
        viewBox="0 0 2313.675 626"
      >
        <g id="Group_51" data-name="Group 51" opacity="0.01">
          <path
            id="Path_38"
            data-name="Path 38"
            d="M117,10.127H233.332V521.551H117ZM106.861,531.688h136.6V0h-136.6Z"
            transform="translate(517.148 0.005)"
            fill="#fff"
          />
          <rect
            id="Rectangle_31"
            data-name="Rectangle 31"
            width="66.231"
            height="461.328"
            transform="translate(659.197 35.183)"
            fill="none"
            stroke="#fff"
            stroke-miterlimit="10"
            stroke-width="1"
          />
          <path
            id="Path_39"
            data-name="Path 39"
            d="M423.149,405.228V10.131H539.477V521.556H10.131V10.131H126.459v395.1h97.233V10.131H340.019v395.1ZM413.018,0V395.091H350.151V0h-136.6V395.091H136.59V0H0V531.687H549.608V0Z"
            fill="#fff"
          />
          <path
            id="Path_40"
            data-name="Path 40"
            d="M6.025,467.353V6.025H72.256V401.116H219.585V6.025h66.237V401.116H419.042V6.025h66.231V467.353Z"
            transform="translate(29.156 29.159)"
            fill="none"
            stroke="#fff"
            stroke-miterlimit="10"
            stroke-width="1"
          />
          <path
            id="Path_41"
            data-name="Path 41"
            d="M236.712,405.228V10.131H511.832V126.459H353.04V199.1H511.832V315.423H353.04v89.8H511.832V521.556H236.712ZM226.575,0V531.687H521.963v-136.6H363.177V325.555H521.963V188.964H363.177V136.6H521.963V0Z"
            transform="translate(1096.497)"
            fill="#fff"
          />
          <path
            id="Path_42"
            data-name="Path 42"
            d="M232.6,467.353V6.025H457.624V72.256H298.832V194.99H457.624v66.231H298.832v139.9H457.624v66.237Z"
            transform="translate(1125.657 29.159)"
            fill="none"
            stroke="#fff"
            stroke-miterlimit="10"
            stroke-width="1"
          />
          <path
            id="Path_43"
            data-name="Path 43"
            d="M296.256,10.127H412.583V521.551H296.256ZM286.13,531.688H422.714V0H286.13Z"
            transform="translate(1384.71 0.005)"
            fill="#fff"
          />
          <rect
            id="Rectangle_32"
            data-name="Rectangle 32"
            width="66.231"
            height="66.231"
            transform="translate(1362.097 559.769)"
            fill="#fff"
          />
          <rect
            id="Rectangle_33"
            data-name="Rectangle 33"
            width="66.231"
            height="66.231"
            transform="translate(1241.851 559.769)"
            fill="#fff"
          />
          <path
            id="Path_44"
            data-name="Path 44"
            d="M332.967,199.1V10.131H741.2V521.556H332.967V405.228h291.9v-89.8h-291.9ZM322.836,0V325.555H614.744v69.536H322.836v136.6H751.328V0Z"
            transform="translate(1562.346)"
            fill="#fff"
          />
          <path
            id="Path_45"
            data-name="Path 45"
            d="M344.492,94.293H520.072V21.656H344.492Zm10.131-62.5H509.941V84.167H354.623Z"
            transform="translate(1667.149 104.803)"
            fill="#fff"
          />
          <path
            id="Path_46"
            data-name="Path 46"
            d="M162.019,21.657V300.426h127l48.578-45.11V60L296.741,21.657ZM327.468,250.9l-42.424,39.393H172.15V31.788H292.735l34.733,32.6Z"
            transform="translate(784.082 104.808)"
            fill="#fff"
          />
          <path
            id="Path_47"
            data-name="Path 47"
            d="M150.494,405.228V10.131H442.4L558.73,126.459V405.228L442.4,521.556H150.494ZM140.363,0V531.687H446.6L568.867,409.421V122.266L446.6,0Z"
            transform="translate(679.279)"
            fill="#fff"
          />
          <path
            id="Path_48"
            data-name="Path 48"
            d="M146.387,467.354V6.026H402.879L504.532,107.679v258.01L402.879,467.354Zm66.237-66.237H374.5l63.79-59.235V124.8L382.306,72.257H212.624Z"
            transform="translate(708.431 29.162)"
            fill="none"
            stroke="#fff"
            stroke-miterlimit="10"
            stroke-width="1"
          />
        </g>
      </svg>
    </Box>
  );

  return (
    <div
      className={`fixed bg-[var(--color-secondary)] rounded-full size-[3rem] flex justify-center top-5  z-50 ${
        isArabic ? "right-5" : "left-5"
      }`}
    >
      <Button onClick={toggleDrawer(true)}>
        <MenuRoundedIcon className="text-white" />
      </Button>
      <Drawer
        anchor={isArabic ? "right" : "left"}
        open={open}
        onClose={toggleDrawer(false)}
      >
        {DrawerList}
      </Drawer>
    </div>
  );
}
