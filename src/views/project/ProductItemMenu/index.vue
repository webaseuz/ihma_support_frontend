<script lang="ts" setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const menuList = ref<any[]>([
  {
    id: 1,
    label: "ProjectProductItem",
    key: "projectProductItem",
    icon: "mdi-briefcase-outline",
    router: "ProjectMenu",
    color: "blue",
    disabled: false
  },
  {
    id: 2,
    label: "marketingResearch",
    key: "marketingResearch",
    icon: "mdi-chart-line",
    router: "MarketingResearch",
    color: "green",
    disabled: false
  },
  // {
  //   id: 3,
  //   label: "smeta",
  //   key: "smeta",
  //   icon: "mdi-cash-multiple",
  //   color: "#facc15",
  //   disabled: true
  // },
  {
    id: 4,
    label: "contract",
    key: "contract",
    icon: "mdi-file-document-outline",
    color: "#7c3aed",
    router: "Contract",
    disabled: false
  },
  {
    id: 5,
    label: "bankDocument",
    key: "bankDocument",
    icon: "mdi-bank",
    color: "grey",
    router: "BankDocument",
    disabled: false
  }
]);
const activeMenu = ref<any>(null);
activeMenu.value = menuList.value.find((e: any) => e.id == Number(route.query.table));

const onClickLeftMenu = async (item: any) => {
  await router.replace({
    name: item.router,
    params: { id: route.query.ownerId ? +route.query.ownerId : route.params.id },
    query: { table: item.id, projectName: route.query.projectName, settlementAccountId : route.query.settlementAccountId || 1 }
  });
  activeMenu.value = item;
};
</script>

<template>
  <div>
    <v-row>
      <v-col cols="12">
        <v-label style="font-size: 20px" class="font-weight-bold">{{ route.query.projectName }}</v-label>
      </v-col>
      <v-col lg="2" cols="12">
        <v-card elevation="0" class="left-menu-list">
          <v-list density="compact">
            <v-list-item
              v-for="(menu, i) in menuList"
              :key="i"
              :active="menu.id == activeMenu?.id"
              @click="onClickLeftMenu(menu)"
              color="info"
              :disabled="menu.disabled"
              class="left-menu mt-2"
              :style="{ borderColor: menu.color }"
            >
              <template v-slot:prepend>
                <v-icon :style="{ color: menu.color }" :icon="menu.icon"></v-icon>
              </template>

              <v-list-item-title>{{ $t(menu.label) }} </v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
      <v-col lg="10" cols="12">
        <!-- <v-card elevation="0">
          <v-card-text>
            <component :id="activeMenu.id" ref="myComponent" :is="activeMenu.component" />
          </v-card-text>
        </v-card> -->
        <router-view></router-view>
      </v-col>
    </v-row>
  </div>
</template>
<style lang="scss" scoped>
.left-menu {
  border-right: 4px solid transparent;
}
.left-menu-list {
  position: sticky;
  top: 100px;
  max-height: 70vh;
  overflow-y: scroll;
  padding-right: 5px;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgb(var(--v-theme-violet));
  }
}
</style>
