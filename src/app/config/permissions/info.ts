import { CircleDotIcon } from "vue-tabler-icons";

export default [
  {
    header: "Info",
    isCollapse: true,
    visible: ["ResponsiblePersonViewAll", "ProductClassifierViewAll", "ProductClassifierView"],
    children: [
      {
        title: "employees",
        to: "/info/responsible-person",
        visible: "ResponsiblePersonViewAll",
        icon: CircleDotIcon
      },
      // {
      //   title: "ProductClassifier",
      //   to: "/info/productClassifier",
      //   visible: ["ProductClassifierViewAll", "ProductClassifierView"],
      //   icon: CircleDotIcon
      // }
    ]
  }
];
