import { RouteRecordRaw } from "vue-router";
import { InfoRoutes } from "@/views/info/Router";
import { ReportRouter } from "@/views/report/Router";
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
    ...ReportRouter,
    {
      name: "Dashboard",
      path: "/home",
      component: () => import("@/views/dashboard.vue")
    }
  ]
};

export default MainRoutes;
