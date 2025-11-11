<script setup lang="ts">
import { ref } from "vue";
import type { IFields, ITableActions } from "@/models/basic";
import UiParentCard from "@/components/UiParentCard.vue";
import FormTableActions from "@/components/form/FormTableActions.vue";
import FormTable from "@/components/form/FormTable.vue";
import { useRouter, useRoute } from "vue-router";
import BankDocumentService from "@/services/project/BankDocument.service";


const formTableRef = ref<InstanceType<typeof FormTable>>();
const router = useRouter();
const route = useRoute();
const permission = "BankDocument";
const routerName = "BankDocument";
// const { parseNumber } = useGlobal();
const defaultQuery: any = {
  ...route.query
};
const actions: ITableActions = {
  isEdit: true,
  isView: true,
  isDelete: true
};
const fields: IFields[] = [
  { key: "id", label: "id", sort: false },
  { key: "docNumber", label: "docNumber", sort: false },
  { key: "docOn", label: "docOn", sort: false },
  { key: "financeYear", label: "financeYear", sort: false },
  { key: "docSum", label: "docSum", sort: false, isAmount : true },
  { key: "settlementAccountCode", label: "settlementAccountCode", sort: false },
  { key: "status", label: "state", sort: false }
];

const filter = ref({
  search: "",
  docNumber: "",
  docOn: "",
  statusIds: [],
  ownerId: Number(route.params.id) || 0,
  sortBy: "",
  orderType: "asc",
  page: 1,
  pageSize: 20,
  totalRows: 0
});

const edit = (item: any) => {
  router.push({
    name: `Edit${routerName}`,
    params: { id: item.id ? item.id : 0 },
    query: {
      ownerId: route.params.id,
      table: route.query.table,
      projectName: route.query.projectName,
      settlementAccountId: route.query.settlementAccountId
    }
  });
};

const view = (item: any) => {
  router.push({
    name: `View${routerName}`,
    params: { id: item.id ? item.id : 0 },
    query: {
      ownerId: route.params.id,
      table: route.query.table,
      projectName: route.query.projectName,
      settlementAccountId: route.query.settlementAccountId
    }
  });
};
const removeKeys = ["statusIds"];
</script>

<template>
  <UiParentCard>
    <filter-page :filter="filter" :removeKeys="removeKeys">
      <template #default="{ createRouteQuery, params, removeKeys }">
        <form-table :fields="fields" :params="params" :defaultQuery="defaultQuery" :remove-keys="removeKeys"
          @createRouteQuery="createRouteQuery" :service="BankDocumentService" :filter="filter"
          ref="formTableRef" :routerName="routerName" :permission="permission" append-action>
          <!-- :canCreate="auth.can(`${permission}Create`)" -->
          <template #header="{ refresh }">
            <form-table-header :canClear="false" :filter="filter" :canCreate="true" @refresh="refresh" @edit="
              () => {
                router.push({
                  name: `Edit${routerName}`,
                  params: { id: 0 },
                  query: { ownerId: route.params.id, table: route.query.table, projectName: route.query.projectName,settlementAccountId: route.query.settlementAccountId }
                });
              }
            " :permission="permission">
            </form-table-header>
          </template>
          <template #actions="{ item, refresh }">
            <FormTableActions :item="item" :actions="actions" :permission="permission" :routerName="routerName"
              :service="BankDocumentService" @refresh="refresh" show-status-actions @edit="edit" @view="view">
            </FormTableActions>
          </template>
        </form-table>
      </template>
    </filter-page>
  </UiParentCard>
</template>
