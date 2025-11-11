import { RouteRecordRaw } from "vue-router";
import { projectItemRouter } from "./widgets/projectProductItem/Router";
import { MarketingResearchRouter } from "./widgets/marketingResearch/Router";
import { ContractRouter } from "./widgets/contract/Router";
import { BankDocumentRouter } from "./widgets/bankDocument/Router";

export const ProjectProductItemRouter: RouteRecordRaw[] = [
  {
    path: "/info/project-menu/:id",
    name: "",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "ProjectMenu",
      breadcrumbs: [
        {
          title: "Project",
          disabled: false,
          href: "#"
        },
        {
          title: "ProjectMenu",
          disabled: true,
          href: "#"
        }
      ]
    },
    children: [
      ...projectItemRouter,
      ...MarketingResearchRouter,
      ...ContractRouter,
      ...BankDocumentRouter
    ]
  }
];
