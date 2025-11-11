<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import UiParentCard from "@/components/UiParentCard.vue";
import { IFields } from "@/models/basic";
import FormTableHeader from "@/components/form/FormTableHeader.vue";
import FormSelectModal from "@/components/form/FormSelectModal.vue";
import { useGlobal } from "@/composables/useGlobal";
import { FormBtn } from "@/models/vuetify/types";
import { CheckIcon, LayoutGridIcon } from "vue-tabler-icons";
import { useRoute } from "vue-router";
import { useAuth } from "@/app/config/store/auth";
import ErpAdmManualService from "@/services/others/erpadmmanual.service";
import OrganizationList from "@/views/project/project/widgets/OrganizationList.vue";
import ErpReportService from "@/services/report/ErpReport.service";

const { can } = useAuth();
const { getAsboColor } = useGlobal();
const route = useRoute();

const fields: IFields[] = [
  { key: "facturaNo", label: "facturaNo", sort: true },
  { key: "facturaDate", label: "facturaDate", sort: true },
  { key: "regSum", label: "summ", sort: true, isAmount: true },
  { key: "buyer", label: "buyer", sort: true },
  { key: "buyerTin", label: "buyerTin", sort: true },
  { key: "contractNo", label: "contractNumber", sort: true },
  { key: "lotId", label: "investId", sort: true },
  { key: "treasStateName", label: "status", sort: true },
  { key: "facturaUrl", label: "facturaUrl", sort: true }
];
const tabs: FormBtn[] = [
  {
    label: "All",
    prependIcon: LayoutGridIcon
  },
  {
    label: "accepted",
    prependIcon: CheckIcon,
    color: "success"
  }
];

const DEFAULT_VALUES = reactive({
  payerInn: "",
  startDate: new Date(new Date().getFullYear(), 0, 1).toLocaleDateString("ru-RU"),
  endDate: new Date().toLocaleDateString("ru-RU"),
  page: 1,
  pageSize: 10,
  totalRows: 0,
  type: 0,
  settlementAccountId: 0,
  organizationId: null,
  organization: "",
  treasStateIds: [] as (number | string)[]
});

const getOrgSettlementAccountList = ref<any[]>([]);
const filter = reactive({ ...DEFAULT_VALUES });
const statusId = ref(+(route.query.status as string) || 0);

const handleClearFilter = () => {
  Object.assign(filter, DEFAULT_VALUES);
};

const getOrgSettlementAccount = () => {
  ErpAdmManualService.OrganizationSettlementAccountSelectList(+filter.payerInn).then((res) => {
    getOrgSettlementAccountList.value = res.data;
  });
};

const updateOrganization = (e: any) => {
  filter.payerInn = e.inn;
  filter.organizationId = e.id;
  filter.organization = e.fullName;
  getOrgSettlementAccount();
};

const openUrl = (url: string) => {
  window.open(url, "_blank");
};

const changeStatus = () => {
  switch (+statusId.value) {
    case 0:
      filter.treasStateIds = [];
      break;
    case 1:
      filter.treasStateIds = [2];
      break;
  }
};

onMounted(() => {
  getOrgSettlementAccount();
});
</script>

<template>
  <UiParentCard>
    <filter-page :filter="filter">
      <template #default="{ createRouteQuery, removeKeys }">
        <form-table ref="formTableRef" :fields="fields" :service="ErpReportService" :filter="filter" apiName="Facture">
          <template #header="{ refresh }">
            <form-table-header hasMenu :filter="filter" @refresh="refresh" @clearFilter="handleClearFilter" :can-create="false" :can-search="false">
              <template #menu-items>
                <v-row class="mt-4 mx-2">
                  <v-col cols="12" v-if="can('FactureViewAll')" class="py-0 mb-n4">
                    <FormSelectModal
                      v-model="filter.organizationId"
                      v-model:model-title="filter.organization"
                      @update:data="
                        (e) => {
                          updateOrganization(e);
                          filter.settlementAccountId = 0;
                        }
                      "
                      :label="$t('organization')"
                      :placeholder="$t('organization')"
                      :component="OrganizationList"
                      required
                      min-width="80%"
                    />
                  </v-col>
                  <v-col cols="12">
                    <form-select
                      v-model="filter.settlementAccountId"
                      :list="getOrgSettlementAccountList"
                      :label="$t('orgSettlementAccountCode')"
                      clearable
                      item-value="value"
                      item-title="code"
                    />
                  </v-col>
                  <v-col cols="12" sm="6">
                    <form-picker v-model="filter.startDate" :label="$t('startDate')" clearable />
                  </v-col>
                  <v-col cols="12" sm="6">
                    <form-picker v-model="filter.endDate" :label="$t('endDate')" clearable />
                  </v-col>
                </v-row>
              </template>
              <template #header-bottom>
                <div class="tabs">
                  <form-toggle-buttons
                    border
                    :tabs="tabs"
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
                </div>
              </template>
            </form-table-header>
          </template>
          <template #treasStateName="{ item }">
            <v-chip class="font-weight-bold px-2 mr-2" rounded="lg" size="small" :color="getAsboColor(item)">
              <span class="ws-nowrap">
                {{ item.treasStateName }}
              </span>
            </v-chip>
          </template>
          <template #facturaUrl="{ item }">
            <v-btn :text="$t('view')" color="info" size="small" @click="openUrl(item.facturaUrl)" />
          </template>
          <template #facturaDate="{ item }">
            {{ new Date(item.facturaDate).toLocaleDateString("ru-RU") }}
          </template>
        </form-table>
      </template>
    </filter-page>
  </UiParentCard>
</template>
