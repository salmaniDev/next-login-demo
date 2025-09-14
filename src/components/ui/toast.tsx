import { GeneralTypes } from "@/types";
import { toast } from "react-toastify";

export const success: GeneralTypes.IToastFunction = (
  message,
  userOptions = {}
) => {
  toast.success(message, {
    ...userOptions,
  });
};

export const error: GeneralTypes.IToastFunction = (
  message,
  userOptions = {}
) => {
  toast.error(message, {
    ...userOptions,
  });
};

export const info: GeneralTypes.IToastFunction = (
  message,
  userOptions = {}
) => {
  toast.info(message, {
    ...userOptions,
  });
};

export const warning: GeneralTypes.IToastFunction = (
  message,
  userOptions = {}
) => {
  toast.warning(message, {
    ...userOptions,
  });
};
