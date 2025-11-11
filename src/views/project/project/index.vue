<script setup lang="ts">
import { ref, reactive } from "vue";
import type { IFields, ISelectList, ITableActions } from "@/models/basic";
import UiParentCard from "@/components/UiParentCard.vue";
import FormTableActions from "@/components/form/FormTableActions.vue";
import FormTable from "@/components/form/FormTable.vue";
import { useRouter, useRoute } from "vue-router";
import { FormBtn } from "@/models/vuetify/types";
import ProjectService from "@/services/project/project.service";
import { useGlobal } from "@/composables/useGlobal";
import { useAuth } from "@/app/config/store/auth";
import ManualService from "@/services/others/manual.service";
import { IFilter } from "@/models/basic";
import { ChecksIcon, GitPullRequestDraftIcon, LayoutGridIcon, XIcon,ArrowBigRightLinesIcon } from "vue-tabler-icons";
const auth = useAuth();
const formTableRef = ref<InstanceType<typeof FormTable>>();
const router = useRouter();
const route = useRoute();
const permission = "Project";
const routerName = "Project";
const expenseCategoryList = ref<ISelectList[]>([]);
const { parseNumber } = useGlobal();
const actions: ITableActions = {
  isEdit: true,
  isView: true
};
const fields: IFields[] = [
  { key: "id", label: "id", sort: true },
  { key: "docOn", label: "docOn", sort: true },
  { key: "code", label: "docNumber", sort: true },
  { key: "expireOn", label: "expireOn", sort: true },
  { key: "expenseForm", label: "expenseForm", sort: true },
  { key: "responsiblePerson", label: "responsiblePerson", sort: true },
  { key: "budgetAmount", label: "budgetAmount", sort: true },
  { key: "title", label: "title", sort: true },
  { key: "decreeNumber", label: "decreeNumber", sort: true },
  { key: "decreeOn", label: "decreeOn", sort: true },
  { key: "status", label: "state", sort: false }
];

const tabs: FormBtn[] = [
  {
    label: "All",
    prependIcon: LayoutGridIcon
  },
  {
    label: "Process",
    prependIcon: GitPullRequestDraftIcon
  },
  {
    label: "Approved",
    color: "success",
    prependIcon: ChecksIcon
  },
  {
    label: "Rejected",
    prependIcon: XIcon,
    color: "error"
  }
];
interface ICustomFilter extends IFilter {
  statusIds: number[];
  expenseFormIds: number[] | null;
  docOn: string;
  docNumber: string;
}
const DEFAULT_VALUES: ICustomFilter = {
  statusIds: [],
  docOn: "",
  docNumber: "",
  expenseFormIds: null,
  search: "",
  sortBy: "",
  orderType: "asc",
  page: 1,
  pageSize: 20,
  totalRows: 0
};

const filter: ICustomFilter = reactive({ ...DEFAULT_VALUES });
const statusId = ref(+(route.query.status as string) || 0);

const edit = (item: any) => {
  router.push({
    name: `Edit${routerName}`,
    params: { id: item.id ? item.id : 0 }
  });
};
const removeKeys = ["statusIds"];
const toContinue = (item: any) => {
  router.push({
    name: `ProjectMenu`,
    params: { id: item.id ? item.id : 0 },
    query: { table: 1, projectName: item.title, settlementAccountId : item.organizationSettlementAccountId || 1 }
  });
};
const changeStatus = () => {
  switch (statusId.value) {
    case 0:
      filter.statusIds = [];
      break;
    case 1:
      filter.statusIds = [4, 6, 1];
      break;
    case 2:
      filter.statusIds = [2, 42];
      break;
    case 3:
      filter.statusIds = [24, 25, 27];
      break;
    default:
  }
};
const clearFilter = () => {
  Object.assign(filter, DEFAULT_VALUES);
};
ManualService.ExpenseFormSelectList().then((res) => {
  expenseCategoryList.value = res.data;
});
</script>

<template>
  <UiParentCard>
    <filter-page :filter="filter" :removeKeys="removeKeys">
      <template #default="{ createRouteQuery, params, removeKeys }">
        <form-table
          :fields="fields"
          :params="params"
          :remove-keys="removeKeys"
          @createRouteQuery="createRouteQuery"
          :service="ProjectService"
          :filter="filter"
          ref="formTableRef"
          :routerName="routerName"
          :permission="permission"
          append-action
        >
          <!-- @row-click="rowClick" -->
          <template #header="{ refresh }">
            <form-table-header
              :canClear="false"
              has-menu
              :canCreate="auth.can(`${permission}Create`)"
              :filter="filter"
              @clear-filter="clearFilter"
              @refresh="refresh"
              @edit="
                () => {
                  router.push({
                    name: `Edit${routerName}`,
                    params: { id: 0 }
                  });
                }
              "
              :permission="permission"
            >
              <template #menu-items="">
                <v-card-text>
                  <v-row>
                    <v-col cols="12" class="py-0">
                      <form-input :label="$t('docNumber')" v-model="filter.docNumber"></form-input>
                    </v-col>
                    <v-col cols="12" class="py-0 mt-3">
                      <form-picker v-model="filter.docOn" :label="$t('docOn')" :clearable="true" :menu-props="{ closeOnContentClick: false }" />
                    </v-col>
                    <v-col cols="12" class="py-1 mt-1">
                      <form-select :list="expenseCategoryList" v-model="filter.expenseFormIds" :label="$t('expenseForm')"> </form-select>
                    </v-col>
                  </v-row>
                </v-card-text>
              </template>
              <template #header-bottom>
                <form-toggle-buttons
                  :tabs="tabs"
                  border
                  divided
                  v-model="statusId"
                  @update:model-value="
                    () => {
                      changeStatus();
                      refresh();
                      createRouteQuery({ filter, params: { status: statusId }, removeKeys });
                    }
                  "
                />
              </template>
            </form-table-header>
          </template>
          <template #actions="{ item, refresh }">
            <FormTableActions
              :item="item"
              :actions="actions"
              :permission="permission"
              :routerName="routerName"
              :service="ProjectService"
              @refresh="refresh"
              show-status-actions
              @edit="edit"
              @view="
                () => {
                  router.push({
                    name: `Edit${routerName}`,
                    params: { id: item.id ? item.id : 0 },
                    query: {
                      view: 1
                    }
                  });
                }
              "
            >
              <template #action>
                <v-list-item :value="'toContinue'">
                  <div class="align-center d-flex gap-2 cursor-pointer" @click="toContinue(item)">
                    <ArrowBigRightLinesIcon color="rgb(var(--v-theme-info))"  size="16" />
                    <span class="text-13"> {{ $t("toContinue") }}</span>
                  </div>
                </v-list-item>
              </template>
            </FormTableActions>
          </template>

          <template #budgetAmount="{ item }">
            <th>{{ parseNumber(item.budgetAmount) }}</th>
          </template>
        </form-table>
      </template>
    </filter-page>
  </UiParentCard>
</template>
