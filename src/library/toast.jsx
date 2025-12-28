import { toast } from "react-toastify";

export const shawSuccess = (message) => {
    toast.success(message, {
      position: toast.POSITION.TOP_CENTER, // Ensure this is correct
    });
  };
export const shawError = (message) => {
  toast.error(message, {
    position: toast.POSITION.TOP_CENTER,
  });
};
