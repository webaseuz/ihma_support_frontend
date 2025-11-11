<script setup lang="ts">
import NavGroup from "./NavGroup/index.vue";
import NavItem from "./NavItem/index.vue";
import LogoRu from "@/assets/images/logo.svg";
import navMenu from "@/app/config/permissions/index";
import { CircleDotIcon, CircleIcon } from "vue-tabler-icons";
import { useCustomizerStore } from "../store/customizer";
import { useAuth } from "../../store/auth";
import NavCollapse from "./NavCollapse/NavCollapse.vue";
const customizer = useCustomizerStore();

const auth = useAuth();

const isVisible = (item: any): boolean => {
  let bool: boolean = false;
  if (Array.isArray(item)) {
    item.forEach((el) => {
      bool = bool || auth.can(el);
    });
    return bool;
  } else if (typeof item === "string") {
    return (bool = auth.can(item));
  } else if (typeof item === "boolean") {
    return (bool = true);
  } else {
    return bool;
  }
};
</script>

<template>
  <v-navigation-drawer
    left
    v-model="customizer.Sidebar_drawer"
    elevation="0"
    rail-width="75"
    :mobile-breakpoint="960"
    app
    class="leftSidebar"
    :rail="customizer.mini_sidebar"
    expand-on-hover
    width="256"
  >
    <div class="pa-5 pl-4" style="display: flex; align-items: center; cursor: pointer" @click="$router.push('/')">
      <img :src="LogoRu" width="50" alt="" />
      <div class="ml-3">
        <b style="font-size: 24px">IHMA</b>
      </div>
      <v-btn
        class="hidden-md-and-down ml-auto"
        icon
        color="primary"
        variant="text"
        @click.stop="customizer.SET_MINI_SIDEBAR(!customizer.mini_sidebar)"
      >
        <v-tooltip activator="parent" location="top">
          {{ customizer.mini_sidebar ? $t("fullMenu") : $t("collapseMenu") }}
        </v-tooltip>
        <CircleDotIcon color="rgb(var(--v-theme-success))" v-if="!customizer.mini_sidebar" />
        <CircleIcon color="rgb(var(--v-theme-success))" v-else />
      </v-btn>
    </div>
    <perfect-scrollbar class="scrollnavbar">
      <v-list class="py-6 px-4">
        <template v-for="(item, index) in navMenu">
          <NavCollapse :item="item" :level="index" v-if="item.isCollapse" />
          <template v-else>
            <NavGroup :item="item" v-if="isVisible(item.visible)"></NavGroup>
            <template v-for="child in item.children">
              <NavItem v-if="isVisible(child.visible)" :item="child" class="leftPadding" />
            </template>
          </template>
        </template>
      </v-list>
      <div
        v-if="!customizer.mini_sidebar"
        class="py-6 px-4"
        style="width: 100%; position: absolute; bottom: 0; background: #e8f5e9; color: #2e7d32; z-index: 1; font-size: 14px"
      >
        {{ $t("clickCtrlEnter") }}
      </div>
    </perfect-scrollbar>
  </v-navigation-drawer>
</template>
