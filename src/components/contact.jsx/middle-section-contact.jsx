import { useTranslation } from "react-i18next";
const MiddleSection = ({ contactInfoData }) => {
  const { t } = useTranslation();
  return (
    <div>
      <h1 className="text-[var(--color-secondary)] text-[1.1rem]">
        {t("Contact Details")}
      </h1>
      {contactInfoData.map((contactInfoData) => (
        <div key={contactInfoData.id}>
          <p className="text-[var(--color-primary)] mt-5 text-[1.1rem]">
            <span className="text-[var(--color-secondary)]">
              {t("Phone")} :
            </span>{" "}
            <bdi>
              {contactInfoData?.phone}
            </bdi>
          </p>
          <p className="text-[var(--color-primary)] mt-5 text-[1.1rem]">
            <span className="text-[var(--color-secondary)]">
              {t("Email")} :
            </span>{" "}
            {contactInfoData?.email}
          </p>
          <p className="text-[var(--color-primary)] mt-5 text-[1.1rem]">
            <span className="text-[var(--color-secondary)]">
              {t("Address")} :
            </span>{" "}
            <bdi>
               <bdi>
              {contactInfoData?.address?.split('/').map((part, index) => (
                <div key={index}>{part.trim()}</div>
              ))}
            </bdi>
            </bdi>
          </p>
        </div>
      ))}
    </div>
  );
};
export default MiddleSection;
