import { RouteRecordRaw } from "vue-router";

export const MarketingResearchRouter: RouteRecordRaw[] = [
  {
    path: "/info/menu/marketing-research/:id",
    name: "MarketingResearch",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "MarketingResearch",
      breadcrumbs: [
        {
          title: "Project",
          disabled: false,
          href: "/info/project"
        },
        {
          title: "MarketingResearch",
          disabled: true,
          href: "#"
        }
      ]
    }
  },

  {
    path: "/info/menu/marketing-research/edit/:id",
    name: "EditMarketingResearch",
    component: () => import("./edit.vue"),
    meta: {
      pageTitle: "MarketingResearch",
      breadcrumbs: [
        {
          title: "Project",
          disabled: false,
          href: "/info/project"
        },
        {
          title: "MarketingResearch",
          disabled: true,
          href: "#"
        }
      ]
    }
  }
];
