import { RouteRecordRaw } from "vue-router";
import { InboxRouter } from "./inbox/Routes";

export const DocumentsRouter: RouteRecordRaw[] = [
    ...InboxRouter
]