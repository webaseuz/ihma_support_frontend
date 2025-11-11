import { RouteRecordRaw } from "vue-router";

export const ProjectRouter: RouteRecordRaw[] = [
  {
    path: "/info/project",
    name: "Project",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "Project",
      breadcrumbs: [
        {
          title: "Project",
          disabled: false,
          href: "#"
        },
        {
          title: "Project",
          disabled: true,
          href: "#"
        }
      ]
    }
  },
  {
    path: "/info/project/edit/:id",
    name: "EditProject",
    component: () => import("./edit.vue"),
    meta: {
      pageTitle: "Project",
      breadcrumbs: [
        {
          title: "Project",
          disabled: false,
          href: "#"
        },
        {
          title: "Project",
          disabled: false,
          href: "/document/project"
        }
      ]
    }
  }
];
