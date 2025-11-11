import type { RouteRecordRaw } from "vue-router";
import { ProjectRouter } from "./project/Router";
import { ProjectProductItemRouter } from './ProductItemMenu/Router'
export const ProjectsRoutes: RouteRecordRaw[] = [...ProjectRouter, ...ProjectProductItemRouter];
