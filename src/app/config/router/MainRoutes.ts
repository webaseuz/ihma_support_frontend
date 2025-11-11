import { RouteRecordRaw } from "vue-router";
import { InfoRoutes } from "@/views/info/Router";
import { ProjectsRoutes } from "@/views/project/Router";
import { ReportRouter } from "@/views/report/Router";
import { DocumnetRoutes } from "@/views/document/Router";
const MainRoutes: RouteRecordRaw = {
  path: "/main",
  meta: {
    requiresAuth: false
  },
  redirect: "/main",
  component: () => import("@/app/config/layouts/FullLayout.vue"),
  children: [
    {
      path: "/",
      redirect: "/home"
    },
    ...InfoRoutes,
    ...ProjectsRoutes,
    ...ReportRouter,
    ...DocumnetRoutes,
    {
      name: "Dashboard",
      path: "/home",
      component: () => import("@/views/dashboard.vue")
    }
  ]
};

export default MainRoutes;
