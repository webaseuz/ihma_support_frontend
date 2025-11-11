<script setup lang="ts">
import { ref } from "vue";
import type { IFields } from "@/models/basic";
import UiParentCard from "@/components/UiParentCard.vue";
import FormTable from "@/components/form/FormTable.vue";
import ProjectProductItemService from "@/services/project/ProjectProductItem.service";
import { useGlobal } from "@/composables/useGlobal";
const formTableRef = ref<InstanceType<typeof FormTable>>();
const permission = "ProjectProductItem";
const routerName = "ProjectProductItem";
import { useRoute } from "vue-router";
const { parseNumber } = useGlobal();
const route = useRoute();
const emits = defineEmits<{ (e: "rowDblClick", item?: any): void }>();
const fields: IFields[] = [
  { key: "id", label: "id", sort: false },
  { key: "title", label: "title", sort: false },
  { key: "measureType", label: "measureType", sort: false },
  { key: "technicalParameters", label: "technicalParameters", sort: false },
  { key: "quantity", label: "quantity", sort: false },
  { key: "unitPrice", label: "unitPrice", sort: false },
  { key: "totalAmount", label: "totalAmount", sort: false }
];
const filter = ref({
  search: "",
  ownerId: Number(route.query.ownerId),
  sortBy: "",
  orderType: "asc",
  page: 1,
  pageSize: 20,
  totalRows: 0
});

const removeKeys = ["statusIds"];
</script>

<template>
  <UiParentCard>
    <form-table
      :fields="fields"
      :remove-keys="removeKeys"
      :service="ProjectProductItemService"
      :filter="filter"
      ref="formTableRef"
      :routerName="routerName"
      :permission="permission"
      append-action
      @rowDblClick="emits('rowDblClick', $event)"
    >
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
  </UiParentCard>
</template>
