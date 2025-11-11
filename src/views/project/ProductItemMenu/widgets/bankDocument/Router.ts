import { RouteRecordRaw } from "vue-router";

export const BankDocumentRouter: RouteRecordRaw[] = [
  {
    path: "/info/menu/bank-document/:id",
    name: "BankDocument",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "BankDocument",
      breadcrumbs: [
        {
          title: "Project",
          disabled: false,
          href: "/info/project"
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
    path: "/info/menu/bank-document/edit/:id",
    name: "EditBankDocument",
    component: () => import("./edit.vue"),
    meta: {
      pageTitle: "BankDocument",
      breadcrumbs: [
        {
          title: "Project",
          disabled: false,
          href: "/info/project"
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
    path: "/info/menu/bank-document/view/:id",
    name: "ViewBankDocument",
    component: () => import("./view.vue"),
    meta: {
      pageTitle: "BankDocument",
      breadcrumbs: [
        {
          title: "Project",
          disabled: false,
          href: "/info/project"
        },
        {
          title: "ProjectProductItem",
          disabled: true,
          href: "#"
        }
      ]
    }
  }
];
