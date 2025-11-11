<script setup lang="ts">
import { RouterView, useRoute } from "vue-router";
import VerticalSidebarVue from "./vertical-sidebar/VerticalSidebar.vue";
import VerticalHeaderVue from "./vertical-header/VerticalHeader.vue";
import BaseBreadcrumb from "@/components/BaseBreadcrumb.vue";
import { useCustomizerStore } from "./store/customizer";
import { useAuth } from "../store/auth";
import { useTheme } from "vuetify";

const theme = useTheme();

const customizer = useCustomizerStore();
const route = useRoute();
const auth = useAuth();
</script>

<template>
  <v-locale-provider>
    <v-app :theme="theme.global.name.value">
      <VerticalSidebarVue />
      <VerticalHeaderVue />

      <v-overlay
        :model-value="auth.authLoading"
        class="align-center justify-center"
      >
        <v-progress-circular
          indeterminate
          bg-color="#fff"
          size="64"
        ></v-progress-circular>
      </v-overlay>
      <v-main class="mt-5" v-if="!auth.authLoading">
        <v-container fluid class="page-wrapper pb-sm-15 pb-10">
          <div :class="customizer.boxed ? 'maxWidth' : ''">
            <BaseBreadcrumb
              v-if="route.meta.pageTitle || route.meta.breadcrumbs"
              :title="$t(route.meta.pageTitle as string)"
              :breadcrumbs="route.meta.breadcrumbs"
            />
            <router-view v-slot="{ Component }">
              <transition name="fade" mode="out-in">
                <!-- <keep-alive exclude="edit,view,CustomNotification"> -->
                <component :is="Component"></component>
                <!-- </keep-alive> -->
              </transition>
            </router-view>
          </div>
        </v-container>
      </v-main>
    </v-app>
  </v-locale-provider>
</template>
