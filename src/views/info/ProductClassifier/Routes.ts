import { RouteRecordRaw } from "vue-router";

export const ProductClassifierRouter: RouteRecordRaw[] = [
  {
    path: "/info/productClassifier",
    name: "ProductClassifier",
    component: () => import("./index.vue"),
    meta: {
      pageTitle: "ProductClassifier",
      breadcrumbs: [
        {
          title: "Info",
          disabled: false,
          href: "#"
        },
        {
          title: "ProductClassifier",
          disabled: true,
          href: "#"
        }
      ]
    }
  },
  {
    path: "/info/productClassifier/edit/:id",
    name: "EditProductClassifier",
    component: () => import("./edit.vue"),
    meta: {
      pageTitle: "ProductClassifier",
      breadcrumbs: [
        {
          title: "Info",
          disabled: false,
          href: "#"
        },
        {
          title: "ProductClassifier",
          disabled: false,
          href: "/document/productClassifier"
        }
      ]
    }
  }
];
