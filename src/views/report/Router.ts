import { RouteRecordRaw } from "vue-router";

export const ReportRouter: RouteRecordRaw[] = [
  {
    path: "/report/GetBankDetails",
    name: "GetBankDetails",
    component: () => import("@/views/report/GetBankDetails/index.vue"),
    meta: {
      pageTitle: "GetBankDetails",
      breadcrumbs: [
        {
          title: "report",
          disabled: false,
          href: "#"
        },
        {
          title: "GetBankDetails",
          disabled: true,
          href: "#"
        }
      ]
    }
  },
  {
    path: "/report/BankDocumentReport",
    name: "BankDocumentReport",
    component: () => import("./BankDocument/index.vue"),
    meta: {
      pageTitle: "BankDocument",
      breadcrumbs: [
        {
          title: "BankDocument",
          disabled: false,
          href: "#"
        },
        {
          title: "BankDocument",
          disabled: true,
          href: "#"
        }
      ]
    }
  },
  {
    path: "/report/ContractRegistration",
    name: "ContractRegistration",
    component: () => import("./ContractRegistration/index.vue"),
    meta: {
      pageTitle: "ContractRegistration",
      breadcrumbs: [
        {
          title: "ContractRegistration",
          disabled: false,
          href: "#"
        },
        {
          title: "ContractRegistration",
          disabled: true,
          href: "#"
        }
      ]
    }
  },
  {
    path: "/report/GetReportFormN2",
    name: "GetReportFormN2",
    component: () => import("@/views/report/GetReportFormN2/index.vue"),
    meta: {
      pageTitle: "GetReportFormN2",
      breadcrumbs: [
        {
          title: "report",
          disabled: false,
          href: "#"
        },
        {
          title: "GetReportFormN2",
          disabled: true,
          href: "#"
        }
      ]
    }
  },
  {
    path: "/report/Facture",
    name: "Facture",
    component: () => import("./Facture/index.vue"),
    meta: {
      pageTitle: "Facture",
      breadcrumbs: [
        {
          title: "Facture",
          disabled: false,
          href: "#"
        },
        {
          title: "Facture",
          disabled: true,
          href: "#"
        }
      ]
    }
  }
];
