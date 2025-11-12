import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import { router } from "@/app/config/router";
import vuetify from "./app/config/plugins/vuetify";
import "@/app/styles/style.scss";
import { maska } from "maska";
// @ts-ignore
import ApiService from "./services/api.service";
import Notifications from "@kyvg/vue3-notification";
import "vue-datepicker-next/index.css";
import "@/services/axios";

import i18n from "./app/config/i18n";
import axios from "axios";
// @ts-ignore
import velocity from "velocity-animate";
import loadComponents from "./componentsLoader";
import { PerfectScrollbarPlugin } from 'vue3-perfect-scrollbar';
import 'vue3-perfect-scrollbar/style.css';

export const buildApp = () => {
  const app = createApp(App);
  const pinia = createPinia();

  ApiService.mount401Interceptor();
  app.directive("mask", maska);
  app.use(router);
  loadComponents(app);

  axios.defaults.headers.common["lang"] = (localStorage.getItem("lang") || "uz_cyrl").replace("_", "-");
  app.use(pinia);
  app.use(Notifications, { velocity });
  app.use(vuetify);
  app.use(i18n);
  app.use(PerfectScrollbarPlugin)

  return { router, app, i18n, pinia };
};
