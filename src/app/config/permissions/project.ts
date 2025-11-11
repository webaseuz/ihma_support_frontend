import { CircleDotIcon } from "vue-tabler-icons";

export default [
  {
    header: "Project",
    isCollapse: true,
    visible: ["ProjectView", "ProjectViewAll", "ProjectBaseDocView", "ProjectBaseDocViewAll"],
    children: [
      {
        title: "ProjectBaseDoc",
        to: "/document/ProjectBaseDoc",
        visible: ["ProjectBaseDocView", "ProjectBaseDocViewAll"],
        icon: CircleDotIcon
      },
      {
        title: "Project",
        to: "/info/project",
        visible: ["ProjectView", "ProjectViewAll"],
        icon: CircleDotIcon
      }
    ]
  }
];
