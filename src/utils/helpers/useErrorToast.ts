import { notify } from "@kyvg/vue3-notification";
import { AxiosError } from "axios";

export const useErrorToast = () => {
  const setError = (err: AxiosError<any>) => {
    if (err.response?.data && err.response.data.errors) {
      let e = err.response.data.errors;
      for (const item in e) {
        notify({
          type: "error",
          text: e[item].toString()
        });
      }
    }
  };

  return {
    setError
  };
};
