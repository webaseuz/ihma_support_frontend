import { RouteRecordRaw } from "vue-router";
import { DocumentsRouter } from "@/views/documents/Routes";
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
    ...DocumentsRouter,
    {
      name: "Dashboard",
      path: "/home",
      component: () => import("@/views/dashboard.vue")
    }
  ]
};

export default MainRoutes;
