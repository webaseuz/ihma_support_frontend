import { CircleDotIcon } from "vue-tabler-icons";

export default [
  {
    header: "Report",
    isCollapse: true,
    visible: ["AppointEmployeeViewAll", "BankDocumentViewAll", "ContractRegistrationViewAll", "ErpReportViewAll", "FactureViewAll"],
    children: [
      {
        title: "ContractRegistration",
        to: "/report/ContractRegistration",
        visible: "ContractRegistrationViewAll",
        icon: CircleDotIcon
      },
      {
        title: "BankDocument",
        to: "/report/BankDocumentReport",
        visible: "BankDocumentViewAll",
        icon: CircleDotIcon
      },
      {
        title: "getBankDetails",
        to: "/report/GetBankDetails",
        visible: "BankDocumentViewAll",
        icon: CircleDotIcon
      },
      {
        title: "Facture",
        to: "/report/Facture",
        visible: "FactureViewAll",
        icon: CircleDotIcon
      },
      {
        title: "GetReportFormN2",
        to: "/report/GetReportFormN2",
        visible: "BankDocumentViewAll",
        icon: CircleDotIcon
      }
    ]
  }
];
