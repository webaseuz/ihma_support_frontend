import type { RouteRecordRaw } from "vue-router";

export const ResponsiblePersonRoutes: RouteRecordRaw[] = [
  {
    path: "/info/responsible-person",
    name: "ResponsiblePerson",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "employees",
      breadcrumbs: [
        {
          title: "Info",
          disabled: false,
          href: "#"
        },
        {
          title: "employees",
          disabled: true,
          href: "#"
        }
      ]
    }
  },
  {
    path: "/info/responsible-person/edit/:id",
    name: "EditResponsiblePerson",
    component: () => import("./edit.vue"),
    meta: {
      pageTitle: "employees",
      breadcrumbs: [
        {
          title: "Info",
          disabled: false,
          href: "#"
        },
        {
          title: "employees",
          disabled: false,
          href: "/info/responsible-person"
        }
      ]
    }
  }
];
