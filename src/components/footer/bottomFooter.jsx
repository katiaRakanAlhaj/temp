import { useTranslation } from "react-i18next";
import useFetchData from "../../hooks/useFetchData";
import i18next from "i18next";

const BottomFooter = ({contactData}) => {
    const { t } = useTranslation();
    return (
      <div className="md:px-[5rem] px-[1rem] py-[3rem] md:gap-x-14 w-full grid md:grid-cols-3 mt-[5rem]">
        {contactData.map((contact) => (
          <>
            <div
              style={{
                fontFamily:
                  i18next.resolvedLanguage === "en"
                    ? `Oswald, sans-serif`
                    : "Noto Kufi Arabic, sans-serif",
              }}
            >
              <p className="my-2 text-[var(--color-secondary)]  text-[1.3rem] md:text-[1.1rem] font-light">
                {t("Phone")}
              </p>
              <p dir={i18next.language == "ar" ? "ltr" : "auto"} className="text-[var(--color-primary)] text-[1.3rem] md:text-[1.1rem]">
                {contact.phone}
              </p>
            </div>
            <div>
              {" "}
              <div>
                <p className="my-2 text-[var(--color-secondary)] text-[1.3rem] md:text-[1.1rem] font-light">
                  {t("Email")}
                </p>
                <p className="text-[var(--color-primary)] text-[1.3rem] md:text-[1.1rem]">
                  {contact.email}
                </p>
              </div>
            </div>
            <div>
              <div>
                <p className="my-2 text-[var(--color-secondary)]  text-[1.3rem] md:text-[1.1rem] font-light">
                  {t("Our Address")}
                </p>
                <p className="text-[var(--color-primary)] text-[1.3rem] md:text-[1.1rem]">
                  {contact.address}
                </p>
              </div>
            </div>
          </>
        ))}
      </div>
    );
  };
export default BottomFooter  