import { CircleDotIcon } from "vue-tabler-icons";

export default [
  {
    header: "Management",
    isCollapse: true,
    visible: ["ContractorPomClassificatorView", "UserInContractorView", "SponsorshipViewAll", "UserView"],
    children: [
      {
        title: "UserInContractor",
        to: "/system/UserInContractor",
        visible: "UserInContractorView",
        icon: CircleDotIcon
      },
      {
        title: "ContractorProduct",
        to: "/system/ContractorProduct",
        visible: "ContractorProductView",
        icon: CircleDotIcon
      },
    ]
  }
];
