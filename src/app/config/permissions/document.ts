import { FileDescriptionIcon } from "vue-tabler-icons";

export default [
  {
    header: "Document",
    isCollapse: true,
    visible: [
      "SubsidyPriceView",
      "ContractorUnblockView",
      "PomClassificatorExpirationView",
      "PatientPomDemandView",
      "PatientPomDemandViewAll",
      "PatientPomDemandViewByRegion",
      "PatientPomDemandViewByDistrict",
      "PatientPomRequestView",
      "PatientPomRequestViewAll",
      "PatientPomRequestViewByRegion",
      "PatientPomRequestViewByDistrict",
      "PomOrderView",
      "PomOrderViewAll",
      "PomOrderViewByDistrict",
      "PomOrderViewByRegion",
      "RentView",
      "RentViewAll",
      "RentViewByDistrict",
      "RentViewByRegion",
      "PomProvideViewAll",
      "PomProvideView",
      "PomProvideViewByRegion",
      "PomProvideViewByDistrict",
      "PomProvideViewByMfy",

      "ApplicationView",
      "PomActView",
      "PomActViewAll",
      "PomActViewByDistrict",
      "PomActViewByRegion",
      "ActApplicationView",
      "CommissionMemberView",
      "CommissionMemberViewAll",
      "CommissionMemberViewByRegion",
      "CommissionMemberViewByDistrict",
      "PomApplicationView",
      "PomApplicationViewAll",
      "PomApplicationViewByRegion",
      "PomApplicationViewByDistrict"
    ],
    children: [
      {
        title: "SubsidyPrice",
        to: "/documents/subsidyprice",
        visible: "SubsidyPriceView",
        icon: FileDescriptionIcon
      },

      {
        title: "ContractorUnblock",
        to: "/documents/ContractorUnblock",
        visible: "ContractorUnblockView",
        icon: FileDescriptionIcon
      },

      {
        title: "PatientPomDemand",
        to: "/documents/patientpomdemand",
        visible: ["PatientPomDemandView", "PatientPomDemandViewAll", "PatientPomDemandViewByRegion", "PatientPomDemandViewByDistrict"],
        icon: FileDescriptionIcon
      },
      {
        title: "PatientPomDemandRemoveDead",
        to: "/documents/PatientPomDemandRemoveDead",
        visible: ["PatientPomDemandView", "PatientPomDemandViewAll", "PatientPomDemandViewByRegion", "PatientPomDemandViewByDistrict"],
        icon: FileDescriptionIcon
      },

      {
        title: "PatientPomRequest",
        to: "/documents/patientpomrequest",
        visible: ["PatientPomRequestView", "PatientPomRequestViewAll", "PatientPomRequestViewByRegion", "PatientPomRequestViewByDistrict"],
        icon: FileDescriptionIcon
      },

      {
        title: "PomRequestAndOrder",
        to: "/documents/PomRequestAndOrder",
        visible: ["PatientPomRequestView", "PatientPomRequestViewAll", "PatientPomRequestViewByRegion", "PatientPomRequestViewByDistrict"],
        icon: FileDescriptionIcon
      },
      {
        title: "PatientPomOrder",
        to: "/documents/patientpomorder",
        visible: ["PomOrderView", "PomOrderViewAll", "PomOrderViewByDistrict", "PomOrderViewByRegion"],
        icon: FileDescriptionIcon
      },
      {
        title: "PatientRentOrder",
        to: "/documents/patientrentorder",
        visible: ["PomOrderView", "PomOrderViewAll", "PomOrderViewByDistrict", "PomOrderViewByRegion"],
        icon: FileDescriptionIcon
      },
      {
        title: "PomProvide",
        to: "/documents/pomprovide",
        visible: ["PomProvideViewAll", "PomProvideView", "PomProvideViewByRegion", "PomProvideViewByDistrict", "PomProvideViewByMfy"],
        icon: FileDescriptionIcon
      },
      {
        title: "PomAct",
        to: "/documents/pom-act-second",
        visible: ["PomActView", "PomActViewAll", "PomActViewByDistrict", "PomActViewByRegion"],
        icon: FileDescriptionIcon
      },
      {
        title: "PomApplication",
        to: "/documents/pomapplication",
        visible: ["PomApplicationView", "PomApplicationViewAll", "PomApplicationViewByRegion", "PomApplicationViewByDistrict"],
        icon: FileDescriptionIcon
      },
      {
        title: "PomActApplication",
        to: "/documents/PomActApplication",
        visible: "ActApplicationView",
        icon: FileDescriptionIcon
      },
      {
        title: "CommissionMember",
        to: "/documents/CommissionMember",
        visible: ["CommissionMemberView", "CommissionMemberViewAll", "CommissionMemberViewByRegion", "CommissionMemberViewByDistrict"],
        icon: FileDescriptionIcon
      }
    ]
  }
];
