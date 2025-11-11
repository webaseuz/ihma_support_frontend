import { RouteRecordRaw } from "vue-router";

export const ProjectBaseDocRouter: RouteRecordRaw[] = [
  {
    path: "/document/ProjectBaseDoc",
    name: "ProjectBaseDoc",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "ProjectBaseDoc",
      breadcrumbs: [
        {
          title: "Document",
          disabled: false,
          href: "#"
        },
        {
          title: "ProjectBaseDoc",
          disabled: true,
          href: "#"
        }
      ]
    }
  },
  {
    path: "/document/ProjectBaseDoc/edit/:id",
    name: "EditProjectBaseDoc",
    component: () => import("./edit.vue"),
    meta: {
      pageTitle: "ProjectBaseDoc",
      breadcrumbs: [
        {
          title: "Document",
          disabled: false,
          href: "#"
        },
        {
          title: "ProjectBaseDoc",
          disabled: false,
          href: "/document/ProjectBaseDoc"
        }
      ]
    }
  },
  {
    path: "/document/ProjectBaseDoc/view/:id",
    name: "ViewProjectBaseDoc",
    component: () => import("./edit.vue"),
    meta: {
      pageTitle: "ProjectBaseDoc",
      breadcrumbs: [
        {
          title: "Document",
          disabled: false,
          href: "#"
        },
        {
          title: "ProjectBaseDoc",
          disabled: false,
          href: "/document/ProjectBaseDoc"
        }
      ]
    },
    props: { isView: true }
  }
];
