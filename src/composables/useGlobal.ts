import { useFormatter } from "@/utils/helpers/formatter";

interface ICheckIsApprovedBetweenWeeks {
  color: string;
  variant: NonNullable<"flat" | "text" | "elevated" | "tonal" | "outlined" | "plain"> | undefined;
}

export const useGlobal = () => {
  const { handleDateIso } = useFormatter();
  const getColor = (item: any) => {
    if (
      item.statusId == 24 ||
      item.statusId == 25 ||
      item.statusId == 23 ||
      item.statusId == 5 ||
      item.stateId == 2 ||
      item.statusId == 3 ||
      item.statusId == 10
    ) {
      return "error";
    } else if (
      item.statusId == 13 ||
      item.statusId == 11 ||
      item.statusId == 26 ||
      item.statusId == 9 ||
      item.statusId == 14 ||
      item.statusId == 16 ||
      item.statusId == 17 ||
      item.statusId == 18 ||
      item.statusId == 21 ||
      item.stateId == 1 ||
      item.statusId == 2
    ) {
      return "success";
    } else if (item.statusId == 6 || item.statusId == 8) {
      return "warning";
    } else if (item.statusId == 7) {
      return "info";
    } else if (item.statusId == 1) {
      return "";
    } else {
      return "primary";
    }
  };
  const getAsboColor = (item: any): string => {
    const errorStatusIds = [25, 30, 31, 32, 70];
    const successStatusIds = [24, 26, 67, 68, 69];
    const warningStatusIds = [66, 113];
    const infoStatusIds = [23, 27, 28, 29];

    const statusId = +item.treasStatusId;
    if (errorStatusIds.includes(statusId)) {
      return "error";
    } else if (successStatusIds.includes(statusId)) {
      return "success";
    } else if (warningStatusIds.includes(statusId)) {
      return "warning";
    } else if (infoStatusIds.includes(statusId)) {
      return "info";
    } else {
      return "primary";
    }
  };
  const getExternalColor = (item: any) => {
    if (item.externalStatusId == 29 || item.externalStatusId == 31 || item.externalStatusId == 33) {
      return "error";
    } else if (item.externalStatusId == 28) {
      return "success";
    } else if (item.externalStatusId == 30) {
      return "warning";
    } else if (item.externalStatusId == 27) {
      return "info";
    } else {
      return "primary";
    }
  };
  const getStepColor = (item: any) => {
    if (item.currentApplicationTypeStepId == 103 || item.currentApplicationTypeStepId == 162) {
      return "error";
    } else if (item.currentApplicationTypeStepId == 104 || item.currentApplicationTypeStepId == 161) {
      return "success";
    } else if (item.currentApplicationTypeStepId == 116) {
      return "warning";
    } else if (item.currentApplicationTypeStepId == 16) {
      return "info";
    } else if (item.currentApplicationTypeStepId == 10 || item.currentApplicationTypeStepId == 1) {
      return "";
    } else {
      return "primary";
    }
  };
  function forceFileDownload(response: any, name: string, type?: string) {
    var blob = new Blob([response.data]);
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;

    if (type) {
      link.setAttribute("download", name + type);
    } else {
      link.setAttribute("download", name);
    }

    document.body.appendChild(link);
    link.click();
  }

  const disabledBeforeTodayAndAfterAWeek = (date: any) => {
    const today = new Date();
    return date > today;
  };
  const parseNumber = (value: number) => {
    return Intl.NumberFormat(undefined, {}).format(value);
  };

  const checkIsApprovedBetweenWeeks = (item: any): ICheckIsApprovedBetweenWeeks => {
    if (item.statusId && item.statusId == 1) {
      const docDate = new Date(handleDateIso(item.docOn).toString());
      const week = new Date(docDate).getTime() + 604800000;
      const now = new Date().getTime() + 86400000;
      if (week <= now) {
        return {
          color: "error",
          variant: "flat"
        };
      }
    }
    return {
      color: getColor(item),
      variant: "tonal"
    };
  };

  return {
    getColor,
    forceFileDownload,
    disabledBeforeTodayAndAfterAWeek,
    parseNumber,
    getExternalColor,
    getStepColor,
    checkIsApprovedBetweenWeeks,
    getAsboColor
  };
};
