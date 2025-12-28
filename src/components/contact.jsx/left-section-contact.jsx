import { useTranslation } from "react-i18next";
const LeftSection = ({contactInfoData}) => {
  const { t } = useTranslation();
  return (
    <div>
      {contactInfoData.map((contact_infoData) => (
        <div key={contact_infoData.id}>
          <h1 className="text-[var(--color-secondary)] text-[1.1rem]">
            {t("contact information")}
          </h1>
          <p className=" text-[1.1rem] text-[var(--color-primary)]">
            {contact_infoData.title}
          </p>
          <p className="mt-5 text-[var(--color-primary)] leading-relaxed text-[1.1rem]">
            {contact_infoData.description}
          </p>
        </div>
      ))}
    </div>
  );
};
export default LeftSection;
