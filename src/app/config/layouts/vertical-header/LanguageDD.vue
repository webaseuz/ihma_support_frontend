<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { ILanguageList } from "@/models/basic";
import { watch } from "vue";
import { useManualStore } from "../../store/Manual";

const { locale } = useI18n({
  locale: "ru"
});

const manualStore = useManualStore();

const ChangeLanguage = (item: ILanguageList) => {
  locale.value = item.code;
  localStorage.setItem("lang", item.code);
  window.location.reload();
};

const unwatch = watch(
  () => manualStore.LanguageList,
  (val) => {
    if (val) {
      if (!localStorage.getItem("lang")) {
        const lang = manualStore.LanguageList.find((el) => el.code === "uz-cyrl");
        if (lang) {
          ChangeLanguage(lang);
        }
      }
      unwatch();
    }
  }
);
</script>
<template>
  <v-menu :close-on-content-click="false" location="bottom">
    <template v-slot:activator="{ props }">
      <v-btn icon variant="text" color="primary" v-bind="props">
        <v-avatar size="36" color="primary">
          <template v-for="item in manualStore.LanguageList">
            <span class="text-h5" v-if="item.code === locale">{{ item.shortName }}</span>
          </template>
        </v-avatar>
        <v-tooltip activator="parent" location="top">
          {{ $t("changeLang") }}
        </v-tooltip>
      </v-btn>
    </template>
    <v-sheet rounded="md" width="200" elevation="10">
      <v-list class="theme-list">
        <v-list-item
          v-for="(item, index) in manualStore.LanguageList"
          :key="index"
          active-color="primary"
          :active="locale == item.code"
          class="d-flex align-center"
          @click="ChangeLanguage(item)"
        >
          <v-list-item-title class="text-subtitle-1 font-weight-regular">
            {{ item.text }}
            <!-- <span class="text-disabled text-subtitle-1 pl-2">({{ item.sh }})</span> -->
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-sheet>
  </v-menu>
</template>
