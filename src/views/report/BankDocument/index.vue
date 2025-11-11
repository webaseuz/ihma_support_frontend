<script setup lang="ts">
import { ref, reactive } from "vue";
import UiParentCard from "@/components/UiParentCard.vue";
import { IFields } from "@/models/basic";
import FormTable from "@/components/form/FormTable.vue";
import FormTableHeader from "@/components/form/FormTableHeader.vue";
import { FormBtn } from "@/models/vuetify/types";
import { ArrowDownIcon, LayoutGridIcon, ArrowUpIcon } from "vue-tabler-icons";
import FormSelectModal from "@/components/form/FormSelectModal.vue";
import { useAdmManualStore } from "@/app/config/store/AdmManual";
import { useAuth } from "@/app/config/store/auth";
import ErpAdmManualService from "@/services/others/erpadmmanual.service";
import ErpReportService from "@/services/report/ErpReport.service";
import OrganizationList from "@/views/project/project/widgets/OrganizationList.vue";

interface IRestInfo {
  restInfo: string;
  restAccountInfo: string;
}

const AdmManualStore = useAdmManualStore();
const { can } = useAuth();

const fields: IFields[] = [
  { key: "id", label: "id", sort: true },
  { key: "documentType", label: "passportParams.documentType", sort: true },
  { key: "docNumber", label: "docNumber", sort: true, thClass: "px-2", tdClass: "ws-nowrap" },
  { key: "docOn", label: "docOn", sort: true },
  { key: "financeYear", label: "financeYear", sort: true },
  { key: "docSum", label: "docSum", sort: true, isAmount: true },
  { key: "payerName", label: "payerName", sort: true, tdClass: "minW-250" },
  { key: "payeeInn", label: "payeeInn", sort: true },
  { key: "itemOfExpense", label: "itemOfExpense", sort: true },
  { key: "operCode", label: "operCode", sort: true },
  { key: "details", label: "details", sort: true },
  { key: "payeeName", label: "payeeName", sort: true, tdClass: "minW-250" }
];

const DEFAULT_VALUES = reactive({
  payerInn: "",
  startDate: new Date(new Date().getFullYear(), 0, 1).toLocaleDateString("ru-RU"),
  endDate: new Date().toLocaleDateString("ru-RU"),
  page: 1,
  pageSize: 20,
  totalRows: 0,
  orgSettlementAccountCode: "",
  settlementAccountId: 0,
  type: 0,
  organizationId: null,
  organization: ""
});

const tabs: FormBtn[] = [
  {
    label: "All",
    prependIcon: LayoutGridIcon
  },
  {
    label: "outSum",
    prependIcon: ArrowUpIcon
  },
  {
    label: "inSum",
    prependIcon: ArrowDownIcon
  }
];
const filter = reactive({ ...DEFAULT_VALUES });
const manualRefresh = ref(false);
const formTableRef = ref<InstanceType<typeof FormTable>>();
const restInfo = ref<IRestInfo>({
  restInfo: "",
  restAccountInfo: ""
});

const handleClearFilter = () => {
  Object.assign(filter, DEFAULT_VALUES);
};
AdmManualStore.fetchRegionSelectList();

const getOrgSettlementAccountList = ref<any[]>([]);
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

const getRestInfo = () => {
  if (!filter.settlementAccountId) {
    restInfo.value.restInfo = "";
    restInfo.value.restAccountInfo = "";
    return;
  }
  filter.orgSettlementAccountCode = getOrgSettlementAccountList.value.find((item) => item.value === filter.settlementAccountId)?.code || "";
  ErpReportService.GetRestInfo(filter)
    .then((res) => {
      restInfo.value = res.data;
    })
    .finally(() => {
      formTableRef.value?.refresh();
    });
};

getOrgSettlementAccount();
</script>

<template>
  <UiParentCard>
    <filter-page :filter="filter">
      <template #default="{ createRouteQuery, removeKeys }">
        <form-table
          ref="formTableRef"
          :fields="fields"
          :service="ErpReportService"
          apiName="BankDocument"
          :filter="filter"
          :manualRefresh="manualRefresh"
          table-height="600"
        >
          <template #header="{ refresh }">
            <form-table-header
              hasMenu
              :filter="filter"
              @refresh="getRestInfo"
              @clearFilter="handleClearFilter"
              :can-create="false"
              :can-search="false"
            >
              <template #menu-items>
                <v-row class="mt-4 mx-2">
                  <v-col cols="12" v-if="can('BankDocumentViewAll')" class="py-0 mb-n4">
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
                <div class="balance-header">
                  <div class="section">
                    <strong> {{ $t("treasury") }}:</strong>
                    <div class="row">
                      <span>{{ restInfo.restInfo }} </span>
                    </div>
                  </div>
                  <div class="section bg-grey-darken-1">
                    <strong>{{ $t("accounting") }}:</strong>
                    <div class="row">
                      <span>{{ restInfo.restAccountInfo }} </span>
                    </div>
                  </div>
                </div>
                <div class="tabs">
                  <form-toggle-buttons
                    border
                    :tabs="tabs"
                    divided
                    v-model="filter.type"
                    @update:model-value="
                      () => {
                        refresh();
                        createRouteQuery({ filter, removeKeys });
                      }
                    "
                  />
                </div>
              </template>
            </form-table-header>
          </template>
        </form-table>
      </template>
    </filter-page>
  </UiParentCard>
</template>
<style>
.ws-nowrap {
  white-space: nowrap;
}
.minW-250 {
  min-width: 250px !important;
}
</style>
<style scoped>
.balance-header {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 14px;
  margin-bottom: 16px;
}

.section {
  font-weight: 500;
  display: flex;
  gap: 12px;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
