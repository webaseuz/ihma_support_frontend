import { RouteRecordRaw } from "vue-router";

export const projectItemRouter: RouteRecordRaw[] = [
  {
    path: "",
    name: "ProjectMenu",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "ProjectProductItem",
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
    path: "/info/menu/project-product-item/edit/:id",
    name: "EditProjectProductItem",
    component: () => import("./edit.vue"),
    meta: {
      pageTitle: "ProjectProductItem",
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
