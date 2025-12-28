import useFetchData from "../../hooks/useFetchData";
import SocialIcons from "../solcial/socialIcon";
const BottomBottomFooter = ({ contactData }) => {
  const { data: settingData } = useFetchData("settings");
  return (
    <div>
      <hr className="!text-[#f4f4f4]" />
      <div className="px-[5rem] grid md:grid-cols-3 py-10">
        <div className="flex md:justify-normal justify-center text-[var(--color-primary)]">
          {settingData?.copyright}
        </div>
        {contactData.map((contact, index) => (
          <div key={index}>
            <SocialIcons contact={contact} /> {/* Use the new component */}
          </div>
        ))}
      </div>
    </div>
  );
};
export default BottomBottomFooter;