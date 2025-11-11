<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import type { IFields, IFilter, ISelectList, ITableActions } from "@/models/basic";
import UiParentCard from "@/components/UiParentCard.vue";
import FormTableActions from "@/components/form/FormTableActions.vue";
import FormTable from "@/components/form/FormTable.vue";
import { useRouter } from "vue-router";
import ProjectBaseDocService from "@/services/project/projectBaseDoc.service";
import { IData } from "./types";
import ManualService from "@/services/others/manual.service";

interface ICustomFilter extends IFilter {
  decreeTypeId: number | null;
  decreeName: string;
  decreeNumber: string;
}

const emits = defineEmits<{ (e: "rowDblClick", item?: IData): void }>();

const router = useRouter();
const permission = "ProjectBaseDoc";
const routerName = "ProjectBaseDoc";
const formTableRef = ref<InstanceType<typeof FormTable>>();
const decreeTypeList = ref<ISelectList[]>([]);

const actions: ITableActions = {
  isEdit: true,
  isView: true
};
const fields: IFields[] = [
  { key: "id", label: "id", sort: true },
  { key: "docOn", label: "docOn", sort: false },
  { key: "decreeName", label: "decreeName", sort: true },
  { key: "decreeNumber", label: "decreeNumber", sort: false },
  { key: "decreeOn", label: "decreeOn", sort: false }
];

const DEFAULT_VALUES: ICustomFilter = {
  search: "",
  sortBy: "",
  orderType: "asc",
  page: 1,
  pageSize: 20,
  totalRows: 0,
  decreeTypeId: null,
  decreeName: "",
  decreeNumber: ""
};
const filter: ICustomFilter = reactive({ ...DEFAULT_VALUES });

const edit = (item: any) => {
  router.push({
    name: `Edit${routerName}`,
    params: { id: item.id ? item.id : 0 }
  });
};
const view = (item: any) => {
  router.push({
    name: `View${routerName}`,
    params: { id: item.id ? item.id : 0 }
  });
};
const setDecreeType = () => {
  ManualService.DecreeTypeSelectList().then((res) => {
    decreeTypeList.value = res.data;
  });
};
const clearFilter = () => {
  Object.assign(filter, DEFAULT_VALUES);
};
onMounted(() => {
  setDecreeType();
});
</script>

<template>
  <UiParentCard>
    <filter-page :filter="filter">
      <template #default="{ createRouteQuery, params, removeKeys }">
        <form-table
          :fields="fields"
          :params="params"
          :remove-keys="removeKeys"
          @createRouteQuery="createRouteQuery"
          :service="ProjectBaseDocService"
          :filter="filter"
          ref="formTableRef"
          :routerName="routerName"
          :permission="permission"
          append-action
          @rowDblClick="emits('rowDblClick', $event)"
        >
          <template #header="{ refresh }">
            <form-table-header
              :canClear="false"
              :filter="filter"
              @refresh="refresh"
              @edit="edit"
              @clear-filter="clearFilter"
              :permission="permission"
              hasMenu
            >
              <template #menu-items>
                <v-card-text>
                  <v-row>
                    <v-col cols="12">
                      <form-input :label="$t('decreeName')" v-model="filter.decreeName"></form-input>
                    </v-col>
                    <v-col cols="12">
                      <form-input :label="$t('decreeNumber')" v-model="filter.decreeNumber"></form-input>
                    </v-col>
                    <v-col cols="12">
                      <form-select v-model="filter.decreeTypeId" :label="$t('decreeType')" :list="decreeTypeList" :clearable="true" />
                    </v-col>
                  </v-row>
                </v-card-text>
              </template>
            </form-table-header>
          </template>
          <template #actions="{ item, refresh }">
            <FormTableActions
              :item="item"
              :actions="actions"
              :permission="permission"
              :routerName="routerName"
              :service="ProjectBaseDocService"
              @refresh="refresh"
              show-status-actions
              @edit="edit"
              @view="view"
            >
            </FormTableActions>
          </template>
        </form-table>
      </template>
    </filter-page>
  </UiParentCard>
</template>
