import type { RouteRecordRaw } from "vue-router";
import { ResponsiblePersonRoutes } from "@/views/info/ResponsiblePerson/Routes";
import { ProductClassifierRouter } from "@/views/info/ProductClassifier/Routes";
export const InfoRoutes: RouteRecordRaw[] = [
    ...ResponsiblePersonRoutes,
    ...ProductClassifierRouter

]