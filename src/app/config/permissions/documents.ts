import { InboxIcon } from "vue-tabler-icons";

export default [
  {
    header: "Documents",
    isCollapse: false,
    visible: true,
    children: [
      {
        title: "Inbox",
        to: "/documents/inbox",
        visible: true,
        icon: InboxIcon
      }
    ]
  }
];
