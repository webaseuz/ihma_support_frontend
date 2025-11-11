import { RouteRecordRaw } from "vue-router";

export const ContractRouter: RouteRecordRaw[] = [
  {
    path: "/info/menu/contract/:id",
    name: "Contract",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "Contract",
      breadcrumbs: [
        {
          title: "Project",
          disabled: false,
          href: "/info/project"
        },
        {
          title: "Contract",
          disabled: true,
          href: "#"
        }
      ]
    }
  },

  {
    path: "/info/menu/contract/edit/:id",
    name: "EditContract",
    component: () => import("./edit.vue"),
    meta: {
      pageTitle: "Contract",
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
  },
  {
    path: "/info/menu/contract/view/:id",
    name: "ViewContract",
    component: () => import("./view.vue"),
    meta: {
      pageTitle: "Contract",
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
