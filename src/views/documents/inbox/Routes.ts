import { RouteRecordRaw } from "vue-router";

export const InboxRouter: RouteRecordRaw[] = [
  {
    path: "/documents/inbox",
    name: "Inbox",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "Inbox",
      breadcrumbs: [
        {
          title: "Documents",
          disabled: false,
          href: "/documents/inbox"
        },
        {
          title: "Inbox",
          disabled: true,
          href: "#"
        }
      ]
    }
  },
];
