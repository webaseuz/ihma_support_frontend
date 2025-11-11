<script setup lang="ts">
import { ref } from "vue";
import type { IFields, ITableActions } from "@/models/basic";
import UiParentCard from "@/components/UiParentCard.vue";
import FormTableActions from "@/components/form/FormTableActions.vue";
import FormTable from "@/components/form/FormTable.vue";
import { useRouter } from "vue-router";
import ResponsiblePersonService from "@/services/info/ResponsiblePerson.service";
import { useAuth } from "@/app/config/store/auth";
const auth = useAuth();
const formTableRef = ref<InstanceType<typeof FormTable>>();
const router = useRouter();
const permission = "ResponsiblePerson";
const routerName = "ResponsiblePerson";

const actions: ITableActions = {
  isEdit: true,
  isView: true
};
const fields: IFields[] = [
  { key: "id", label: "id", sort: true },
  { key: "fullName", label: "fullname", sort: true },
  { key: "positionType", label: "positionType", sort: true },
  { key: "state", label: "state", sort: false }
];

const filter = ref({
  search: "",
  sortBy: "",
  orderType: "asc",
  page: 1,
  pageSize: 20,
  totalRows: 0
});

const edit = (item: any) => {
  router.push({
    name: `Edit${routerName}`,
    params: { id: item.id ? item.id : 0 }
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
          :remove-keys="removeKeys"
          @createRouteQuery="createRouteQuery"
          :service="ResponsiblePersonService"
          :filter="filter"
          ref="formTableRef"
          :routerName="routerName"
          :permission="permission"
          append-action
        >
          <template #header="{ refresh }">
            <form-table-header
              :canClear="false"
              :canCreate="auth.can(`${permission}Create`)"
              :filter="filter"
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
            </form-table-header>
          </template>
          <template #actions="{ item, refresh }">
            <FormTableActions
              :item="item"
              :actions="actions"
              :permission="permission"
              :routerName="routerName"
              :service="ResponsiblePersonService"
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
        </form-table>
      </template>
    </filter-page>
  </UiParentCard>
</template>
