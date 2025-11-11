<script setup lang="ts">
import { reactive, ref } from "vue";
import { ISelectList, type IFields, type IFilter } from "@/models/basic";
import UiParentCard from "@/components/UiParentCard.vue";
import OrganizationService from "@/services/others/organization.service";
import { IEmployeeList } from "@/models/info/employee";
import { useAdmManualStore } from "@/app/config/store/AdmManual";
import AdmManualService from "@/services/others/admmanual.service";
import ErpAdmManualService from "@/services/others/erpadmmanual.service";

interface ICustomFilter extends IFilter {
  regionId: number | null;
  districtId: number | null;
  organizationClassificationId: number | null;
  organizationalStructureId: number | null;
  isIhma: boolean;
}

const permission = "Organization";
const routerName = "Employee";
const admManualStore = useAdmManualStore();
const emits = defineEmits<{ (e: "rowDblClick", item?: IEmployeeList): void }>();

const fields: IFields[] = [
  { key: "id", label: "id", sort: true },
  { key: "fullName", label: "fullName", sort: true },
  { key: "inn", label: "inn", sort: true },
  { key: "region", label: "region", sort: true },
  { key: "district", label: "district", sort: true }
];

const districtList = ref<ISelectList[]>([]);
const organizationClassificationSelectList = ref<ISelectList[]>([]);

const DEFAULT_VALUES: ICustomFilter = reactive({
  search: "Ижтимоий ҳимо",
  sortBy: "",
  orderType: "asc",
  page: 1,
  pageSize: 20,
  totalRows: 0,
  districtId: null,
  regionId: null,
  organizationalStructureId: null,
  organizationClassificationId: null,
  isIhma: true
});
const filter: ICustomFilter = reactive({ ...DEFAULT_VALUES });

const clearFilter = () => {
  Object.assign(filter, DEFAULT_VALUES);
};

const getDistrict = () => {
  if (!filter.regionId) return;
  filter.districtId = null;
  districtList.value = [];
  AdmManualService.DistrictSelectList(filter.regionId).then((res) => {
    districtList.value = res.data;
  });
};
const getOrganizationClassificationSelectList = () => {
  ErpAdmManualService.OrganizationClassificationSelectList().then((res) => {
    organizationClassificationSelectList.value = res.data;
  });
};

admManualStore.fetchRegionSelectList();
getOrganizationClassificationSelectList();
</script>

<template>
  <UiParentCard>
    <form-table
      :fields="fields"
      :service="OrganizationService"
      :filter="filter"
      :routerName="routerName"
      :permission="permission"
      @rowDblClick="emits('rowDblClick', $event)"
    >
      <template #header="{ refresh }">
        <form-table-header :filter="filter" hasMenu @refresh="refresh" @clearFilter="clearFilter" :canCreate="false">
          <template #menu-items>
            <v-row class="mt-4 mx-2">
              <v-col cols="12">
                <form-select
                  v-model="filter.regionId"
                  :label="$t('region')"
                  :list="admManualStore.RegionSelectList"
                  @update:model-value="getDistrict"
                />
              </v-col>
              <v-col cols="12">
                <form-select v-model="filter.districtId" :label="$t('district')" :list="districtList" />
              </v-col>
              <v-col cols="12">
                <form-select
                  v-model="filter.organizationClassificationId"
                  :label="$t('organizationClassification')"
                  :list="organizationClassificationSelectList"
                />
              </v-col>
              <v-col cols="12">
                <form-checkbox v-model="filter.isIhma" :label="$t('isIhma')" />
              </v-col>
            </v-row>
          </template>
        </form-table-header>
      </template>
    </form-table>
  </UiParentCard>
</template>