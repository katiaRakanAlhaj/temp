import i18next from "i18next";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ToastContainer, toast } from "react-toastify"; // Import toast here
import "react-toastify/dist/ReactToastify.css";
import "./contact.style.css";
const RightSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(`Changing ${name} to ${value}`); // Debug log
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setIsLoading(false);
      return;
    }
    
    setIsLoading(true); // Set loading to true when starting submission
    const notify = () => toast(t("data send successfully!")); // Use toast here

    try {
      console.log("Form data being submitted:", formData);
      const response = await fetch("https://souroh-alfahad.com.iq/api/contact_form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        notify(); // Call notify to show success message
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          phone: "",
        });
      } else {
        const errorData = await response.json(); // Parse the error response
        console.error("Error saving data:", errorData);
      }
    } catch (error) {
      console.error("Network error:", error);
    } finally {
      setIsLoading(false); // Reset loading state after submission completes
    }
  };

  const { t } = useTranslation();
  const isArabic = i18next.language === "ar";

  return (
    <div>
      <h1 className="text-[var(--color-secondary)] text-[1.1rem]">
        {t("Contact Form")}
      </h1>
      <div className="mt-5 flex flex-col gap-y-4">
        <input
          type="text"
          className="w-full focus-visible:outline-none border-b-[1px] border-[#f4f4f4] pb-3 focus-visible:border-b-nu placeholder-[var(--color-primary)]"
          placeholder={t("Your Name*")}
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        <div className="flex gap-x-4">
          <input
            type="text"
            className="focus-visible:outline-none border-b-[1px] border-[#f4f4f4] pb-3 focus-visible:border-b-nu w-1/2 placeholder-[var(--color-primary)]"
            placeholder={t("Your Email*")}
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <input
          type="text"
          className="w-full focus-visible:outline-none border-b-[1px] border-[#f4f4f4] pb-3 focus-visible:border-b-nu placeholder-[var(--color-primary)]"
          placeholder={t("Subject")}
          name="subject"
          value={formData.subject}
          onChange={handleChange}
        />
        <input
          type="text"
          className="w-full focus-visible:outline-none border-b-[1px] border-[#f4f4f4] pb-3 focus-visible:border-b-nu placeholder-[var(--color-primary)]"
          placeholder={t("Phone")}
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <textarea
          className="w-full h-[6rem] focus-visible:outline-none border-b-[1px] border-[#f4f4f4] pb-3 focus-visible:border-b-nu placeholder-[var(--color-primary)]"
          placeholder={t("Message*")}
          name="message"
          value={formData.message}
          onChange={handleChange}
        />
        <button
          disabled={isLoading}
          className={`w-fit hover:bg-[#323232] transition-all duration-300 px-5 py-3 bg-[var(--color-secondary)] uppercase text-white h-full ${
            isArabic ? "" : "tracking-[0.2rem]"
          }`}
          onClick={handleSubmit}
          type="submit"
        >
          {isLoading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
              {t("Sending...")} {/* Change the button text to indicate loading */}
            </div>
          ) : (
            t("send message")
          )}
        </button>
        <ToastContainer />
      </div>
    </div>
  );
};

export default RightSection;