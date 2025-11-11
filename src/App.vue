<template>
  <div>
    <RouterView></RouterView>
    <CustomNotification />
    <GlobalKeydownDialog/>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import CustomNotification from "./components/CustomNotification.vue";
import ApiService from "./services/api.service";
import GlobalKeydownDialog from "./components/GlobalKeydownDialog.vue";
import { RouterView } from "vue-router";
import { useManualStore } from "./app/config/store/Manual";

ApiService.setHeader();
const store = useManualStore();
store.setOrganizations();
store.setDocumentTypeList();

onMounted(() => {
  store.fetchLanguageList();
});
</script>
<style>
tr:nth-child(odd) {
  background: rgb(var(--v-theme-oddTableColor));
}

a {
  text-decoration: none;
  outline: none;
  color: inherit;
}
</style>
