<script setup lang="ts">
import { ref } from "vue";
import type { IFields, ITableActions } from "@/models/basic";
import UiParentCard from "@/components/UiParentCard.vue";
import FormTableActions from "@/components/form/FormTableActions.vue";
import FormTable from "@/components/form/FormTable.vue";
import { useRouter, useRoute } from "vue-router";
import ProjectProductItemService from "@/services/project/ProjectProductItem.service";
import { useGlobal } from "@/composables/useGlobal";
const formTableRef = ref<InstanceType<typeof FormTable>>();
const router = useRouter();
const route = useRoute();
const permission = "ProjectProductItem";
const routerName = "ProjectProductItem";
const { parseNumber } = useGlobal();
const defaultQuery: any = {
  ...route.query
};
const actions: ITableActions = {
  isEdit: true,
  isView: true,
  isDelete : true
};
const fields: IFields[] = [
  { key: "id", label: "id", sort: false },
  { key: "title", label: "title", sort: false },
  // { key: "measureType", label: "measureType", sort: false },
  // { key: "technicalParameters", label: "technicalParameters", sort: false },
  // { key: "quantity", label: "quantity", sort: false },
  // { key: "unitPrice", label: "unitPrice", sort: false },
  // { key: "totalAmount", label: "totalAmount", sort: false }
];

const filter = ref({
  search: "",
  sortBy: "",
  orderType: "asc",
  page: 1,
  ownerId: Number(route.params.id) || 0,
  pageSize: 20,
  totalRows: 0
});

const edit = (item: any) => {
  router.push({
    name: `Edit${routerName}`,
    params: { id: item.id ? item.id : 0 },
    query: { ownerId: item.ownerId, table: route.query.table, projectName: route.query.projectName }
  });
};

const removeKeys = ["statusIds"];
</script>

<template>
  <UiParentCard>
    <filter-page :filter="filter" :removeKeys="removeKeys">
      <template #default="{ createRouteQuery, params, removeKeys }">
        <form-table
          :fields="fields"
          :params="params"
          :defaultQuery="defaultQuery"
          :remove-keys="removeKeys"
          @createRouteQuery="createRouteQuery"
          :service="ProjectProductItemService"
          :filter="filter"
          ref="formTableRef"
          :routerName="routerName"
          :permission="permission"
          append-action
        >
          <!-- :canCreate="auth.can(`${permission}Create`)" -->
          <template #header="{ refresh }">
            <form-table-header
              :canClear="false"
              :filter="filter"
              @refresh="refresh"
              @edit="
                () => {
                  router.push({
                    name: `Edit${routerName}`,
                    params: { id: 0 },
                    query: { ownerId: route.params.id, table: route.query.table, projectName: route.query.projectName }
                  });
                }
              "
              :permission="permission"
            >
            </form-table-header>
          </template>
          <template #actions="{ item, refresh }">
            <FormTableActions
              :item="item"
              :actions="actions"
              :permission="permission"
              :routerName="routerName"
              :service="ProjectProductItemService"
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
            </FormTableActions>
          </template>

          <template #quantity="{ item }">
            <th>{{ parseNumber(item.quantity) }}</th>
          </template>
          <template #unitPrice="{ item }">
            <th>{{ parseNumber(item.unitPrice) }}</th>
          </template>
          <template #totalAmount="{ item }">
            <th>{{ parseNumber(item.totalAmount) }}</th>
          </template>
        </form-table>
      </template>
    </filter-page>
  </UiParentCard>
</template>
