<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { ArrowLeftIcon } from "vue-tabler-icons";

defineProps<{
  title?: string;
  breadcrumbs?: unknown;
  icon?: string;
}>();

const route = useRoute();
const router = useRouter();
</script>

<template>
  <div class="mt-3 mb-6 w-100">
    <div class="d-flex justify-space-between w-100">
      <div class="d-flex py-0 align-center w-100">
        <div class="w-100 d-flex" style="align-items: center">
          <transition name="fade" mode="out-in">
            <v-icon :title="$t('Back')" v-if="route.params.id" @click="router.back()" style="font-size: 32px; cursor: pointer"
              >mdi-chevron-left</v-icon
            >
          </transition>
          <h3 class="text-h3">{{ title }}</h3>
          <span style="width: 2px; height: 30px; background-color: #999; margin-left: 15px"></span>
          <v-breadcrumbs v-if="Array.isArray(breadcrumbs)" :items="breadcrumbs">
            <template v-slot:divider v-if="breadcrumbs">
              <v-icon>mdi-chevron-right</v-icon>
            </template>

            <template v-slot:title="{ item }">
              <h6 v-if="item.title" class="text-medium-emphasis text-subtitle-1">
                {{ $t(item.title) }}
              </h6>
            </template>
          </v-breadcrumbs>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.page-breadcrumb {
  .v-toolbar {
    background: transparent;
  }
}
</style>
