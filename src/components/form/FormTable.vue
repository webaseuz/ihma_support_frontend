<script setup lang="ts">
import { ITable } from "@/models/vuetify/types";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import axios from "axios";
import { onMounted } from "vue";
import { onActivated } from "vue";
import { nextTick, watch } from "vue";
import { ref, computed } from "vue";
import { ArrowDownIcon, ArrowUpIcon } from "vue-tabler-icons";
import FormAllInOne from "./FormAllInOne.vue";

const props = withDefaults(defineProps<ITable>(), {
  permission: "",
  hasPagination: true,
  apiName: "GetList",
  tableHeight: "540",
  resData: "rows",
  density: "compact",
  fixedHeader: true,
  identifier: true,
  selectionItemKey: "id",
  cursor: false
});

const emits = defineEmits(["createRouteQuery", "rowClick", "rowDblClick"]);

const data = ref<any[]>([]);
const { setError } = useErrorToast();

const loading = ref<boolean>(true);
const selectionItems = ref<number[] | string[]>([]);
const selectAll = ref(false);

const firstNumber = computed(() => {
  if (props.filter) {
    return (props.filter.page - 1) * props.filter.pageSize + 1;
  }
  return 0;
});

const lastNumber = computed(() => {
  if (props.filter) {
    if (props.filter.totalRows < props.filter.pageSize) {
      return props.filter.totalRows;
    } else {
      if (props.filter.page * props.filter.pageSize > props.filter.totalRows) {
        return props.filter.totalRows;
      } else {
        return props.filter.page * props.filter.pageSize;
      }
    }
  }
  return 0;
});

const getColor = (item: any) => {
  if (
    item.statusId == 24 ||
    item.statusId == 25 ||
    item.statusId == 23 ||
    item.statusId == 5 ||
    item.stateId == 2 ||
    item.statusId == 3 ||
    item.statusId == 10
  ) {
    return "error";
  } else if (
    item.statusId == 13 ||
    item.statusId == 11 ||
    item.statusId == 26 ||
    item.statusId == 9 ||
    item.statusId == 14 ||
    item.statusId == 16 ||
    item.statusId == 17 ||
    item.statusId == 18 ||
    item.statusId == 21 ||
    item.stateId == 1 ||
    item.statusId == 2
  ) {
    return "success";
  } else if (item.statusId == 6 || item.statusId == 8) {
    return "warning";
  } else if (item.statusId == 7) {
    return "info";
  } else if (item.statusId == 1) {
    return "";
  } else {
    return "primary";
  }
};

const getData = async () => {
  loading.value = true;
  emits("createRouteQuery", { filter: props.filter, params: props.params, removeKeys: props.removeKeys, defaultQuery: props.defaultQuery });
  await nextTick();
  try {
    props.service[props.apiName](props.filter)
      .then((res: any) => {
        if (props.resData.length > 0) {
          data.value = res.data[props.resData];
        } else {
          data.value = res.data;
        }
        props.filter.totalRows = res.data.total;
      })
      .catch((error: any) => {
        if (axios.isCancel(error)) {
          loading.value = true;
          return;
        }
        setError(error);
        loading.value = false;
      })
      .finally(() => {
        loading.value = false;
      });
  } catch (e) {
    throw new Error(`что то пошло не так, подробности: ${e}`);
  }
};

const refresh = () => {
  loading.value = true;
  try {
    props.filter.page = 1;
    emits("createRouteQuery", { filter: props.filter, params: props.params, removeKeys: props.removeKeys, defaultQuery: props.defaultQuery });
    data.value = [];
    props.service[props.apiName](props.filter)
      .then((res: any) => {
        if (props.resData.length > 0) {
          data.value = res.data[props.resData];
        } else {
          data.value = res.data;
        }
        props.filter.totalRows = res.data.total;
      })
      .catch((error: any) => {
        if (axios.isCancel(error)) {
          loading.value = true;
          return;
        }
        setError(error);
        loading.value = false;
      })
      .finally(() => {
        loading.value = false;
      });
  } catch (e) {
    throw new Error(`что то пошло не так, подробности: ${e}`);
  }
};

const parseNumber = (value: number) => {
  return Intl.NumberFormat(undefined, {}).format(value);
};

const sort = (item: any) => {
  if (props.filter) {
    props.filter.sortBy = item.key;
    if (props.filter.orderType == "asc") {
      props.filter.orderType = "desc";
    } else {
      props.filter.orderType = "asc";
    }
    refresh();
  }
};

const setSelectAll = () => {
  let arr: any[] = [];
  if (selectAll.value) {
    data.value.forEach((el) => {
      // @ts-ignore
      arr.push(el[props.selectionItemKey]);
      // selectionItems.value.push(el[props.selectionItemKey])
    });
  } else {
    selectionItems.value = [];
  }

  selectionItems.value = [...new Set(arr)];
};

defineExpose({
  refresh,
  sort,
  getData
});

const path = window.location.pathname.split("/")[1] + window.location.pathname.split("/")[2];
onActivated(() => {
  if (typeof localStorage !== "undefined") {
    const signal = localStorage.getItem(`signal_${path}`);

    if (signal && signal === "refresh") {
      getData();
      localStorage.removeItem(`signal_${path}`);
    }
  }
});

watch(
  () => props.manualRefresh,
  () => {
    refresh();
  }
);

watch(
  () => selectionItems.value,
  () => {
    selectAll.value = false;
    // @ts-ignore
    if (data.value.every((el: any) => selectionItems.value.includes(el[props.selectionItemKey]))) {
      selectAll.value = true;
    }
  }
);

onMounted(() => {
  if (props.identifier) {
    getData();
  } else {
    loading.value = false;
  }
});
</script>

<template>
  <div>
    <slot name="header" :refresh="refresh" :loading="loading" :parseNumber="parseNumber" :getData="getData"> </slot>
    <!-- v-if="selectionItems.length" -->
    <FormAllInOne
      @getData="getData"
      @refresh="refresh"
      v-if="tableSelection"
      :permission="permission"
      :selectionItems="selectionItems"
      :service="props.service"
      :data="data"
      :selectionItemKey="selectionItemKey"
    />
    <v-card class="border" elevation="0">
      <v-table
        class="month-table"
        :height="tableHeight"
        :density="density"
        :fixed-header="fixedHeader"
        :fixed-footer="fixedFooter"
        :class="tableClass"
        :hover="hover"
        :ref="tableRef"
      >
        <thead class="text-center">
          <tr>
            <th class="font-weight-bold text-center" v-if="prependAction && !selectionItems.length">
              <v-label>{{ $t("actions") }}</v-label>
            </th>
            <th class="font-weight-bold text-center" v-if="tableSelection">
              <v-checkbox
                v-model:model-value="selectAll"
                @update:model-value="setSelectAll"
                :false-value="false"
                :true-value="true"
                indeterminate
              ></v-checkbox>
            </th>
            <template v-for="(field, index) in fields">
              <slot :name="`header-${field.key}`" :index="index" :field="field">
                <th class="font-weight-bold pa-0" @click="sort(field)" :class="field.thClass">
                  <div class="d-flex align-center cursor-pointer mx-2">
                    <v-label>
                      {{ $t(field.label) }}
                    </v-label>
                    <ArrowDownIcon size="20" v-if="filter && filter.sortBy == field.key && filter.orderType == 'desc' && field.sort" />
                    <ArrowUpIcon size="20" v-if="filter && filter.sortBy == field.key && filter.orderType == 'asc' && field.sort" />
                  </div>
                </th>
              </slot>
            </template>
            <th class="font-weight-bold text-center" v-if="appendAction && !selectionItems.length">
              <v-label>{{ $t("actions") }}</v-label>
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="loading">
            <td class="px-0" :colspan="fields.length + 1">
              <div>
                <v-skeleton-loader type="table-tbody"></v-skeleton-loader>
                <v-skeleton-loader type="table-tbody"></v-skeleton-loader>
              </div>
            </td>
          </tr>

          <tr v-if="(!loading && data && data.length == 0) || (!loading && !data)">
            <td class="font-weight-bold h5 text-center" style="background-color: #fff" :colspan="fields.length + 1">
              <div class="bg-light">
                {{ $t("NotFound") }}
              </div>
            </td>
          </tr>
          <template v-if="!loading && data">
            <tr
              :class="[props.cursor ? 'cursor-pointer' : '']"
              v-for="(item, index) in data"
              :key="index"
              @click="emits('rowClick', item)"
              @dblclick="emits('rowDblClick', item)"
            >
              <!-- ACTIONS -->
              <td v-if="prependAction && !selectionItems.length">
                <slot name="prepend-action" :item="item" :refresh="refresh" :getData="getData"> </slot>
              </td>

              <td v-if="tableSelection"><v-checkbox v-model:model-value="selectionItems" :value="item[selectionItemKey]"></v-checkbox></td>
              <template v-for="(field, fieldIndex) in fields">
                <slot :name="`item-${field.key}`" :item="item" :index="index" :field="field">
                  <td :key="fieldIndex" :class="[field.tdClass]">
                    <template v-if="field.key != 'status' && field.key != 'prtnContractStatus' && field.key != 'state'">
                      <slot :name="field.key" :item="item" :index="index" :field="field">
                        {{ field.isAmount ? parseNumber(item[field.key]) : item[field.key] }}
                      </slot>
                    </template>
                    <template v-if="field.key == 'status'">
                      <slot :name="'status'" :item="item" :index="index">
                        <v-chip class="font-weight-bold px-2 mr-2" rounded="lg" size="small" :color="getColor(item)">
                          {{ item[field.key] }}
                        </v-chip>
                      </slot>
                    </template>
                    <slot :name="'state'" :item="item" :index="index">
                      <v-chip class="font-weight-bold px-2 mr-2" rounded="lg" size="small" v-if="field.key == 'state'" :color="getColor(item)">
                        {{ item[field.key] }}
                      </v-chip>
                    </slot>
                    <slot :name="'prtnContractStatus'" :item="item" :index="index">
                      <v-chip
                        class="font-weight-bold px-2 mr-2"
                        rounded="lg"
                        size="small"
                        v-if="field.key == 'prtnContractStatus'"
                        :color="getColor(item)"
                      >
                        {{ item[field.key] }}
                      </v-chip>
                    </slot>
                  </td>
                </slot>
              </template>
              <!-- ACTIONS -->
              <td v-if="appendAction && !selectionItems.length">
                <slot name="actions" :item="item" :refresh="refresh" :getData="getData" :loading="loading" :parseNumber="parseNumber"> </slot>
              </td>
            </tr>
          </template>
        </tbody>
      </v-table>
    </v-card>
    <slot name="pagination" :lastNumber="lastNumber" :firstNumber="firstNumber" :filter="filter" :refresh="refresh" :getData="getData">
      <v-row class="mt-1" v-if="props.filter && hasPagination">
        <v-col class="d-flex" style="align-items: center">
          <div style="float: left; font-size: 12px">
            {{ $t("RecordsFrom") }} {{ firstNumber }} {{ $t("by") }}
            {{ lastNumber }}
            {{ $t("of") }}
            {{ filter.totalRows }}
          </div>

          <div class="ml-2">
            <v-combobox
              density="compact"
              class="mt-4"
              v-model="filter.pageSize"
              @update:modelValue="getData"
              :items="[20, 50, 100, 200, 500]"
              variant="solo"
            ></v-combobox>
          </div>
        </v-col>
        <v-col class="text-right">
          <v-pagination
            @click="getData"
            rounded="circle"
            class="my-custom-pagination"
            v-model="filter.page"
            :length="Math.ceil(filter.totalRows / filter.pageSize)"
            :total-visible="5"
          ></v-pagination>
        </v-col>
      </v-row>
    </slot>
  </div>
</template>

<style lang="scss" scoped>
a {
  text-decoration: none;
  outline: none;
  background: transparent;
}
</style>
