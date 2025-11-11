<script setup lang="ts">
import { onMounted, ref } from "vue";
import type { IFields, ISelectList } from "@/models/basic";
import UiParentCard from "@/components/UiParentCard.vue";
import { reactive } from "vue";
import { useGlobal } from "@/composables/useGlobal";
import { notify } from "@kyvg/vue3-notification";
import { useI18n } from "vue-i18n";
import { useAuth } from "@/app/config/store/auth";
import ErpAdmManualService from "@/services/others/erpadmmanual.service";
import ErpReportService from "@/services/report/ErpReport.service";
import OrganizationList from "@/views/project/project/widgets/OrganizationList.vue";

interface ICustomFilter {
  dateStart: string;
  dateEnd: string;
  orgSettlementAccountId: number | null;
  payerInn: string;
  organizationId: number | null;
  organization: string;
}
const { t } = useI18n();
const { can } = useAuth();
const { parseNumber } = useGlobal();

const fields: IFields[] = [
  { key: "itemOfExpenseName", label: "itemOfExpenseName", sort: true, tdClass: "border", thClass: "border" },
  { key: "itemOfExpenseCode", label: "itemOfExpenseCode", sort: true, tdClass: "border", thClass: "border" },
  {
    key: "cashExpenseAmount",
    label: "cashExpenseAmount",
    sort: true,
    tdClass: "border text-right",
    thClass: "text-right border"
  },
  {
    key: "accountCashExpenseAmount",
    label: "accountCashExpenseAmount",
    sort: true,
    tdClass: "border text-right",
    thClass: "text-right border"
  },
  { key: "diffAmount", label: "diffAmount", sort: true, tdClass: "border text-right", thClass: "text-right border" },
  { key: "restAmount", label: "restAmount", sort: true, tdClass: "border text-right", thClass: "text-right border" },
  {
    key: "actualExpenseAmount",
    label: "actualExpenseAmount",
    sort: true,
    tdClass: "text-right border",
    thClass: "text-right border"
  },
  { key: "budgetAmount", label: "budgetAmount", sort: true, thClass: "text-right border", tdClass: "text-right border" }
];

const DEFAULT_VALUES: ICustomFilter = {
  dateStart: new Date(new Date().getFullYear(), 0, 1).toLocaleDateString("ru-RU"),
  dateEnd: new Date().toLocaleDateString("ru-RU"),
  orgSettlementAccountId: null,
  payerInn: "",
  organizationId: null,
  organization: ""
};

const menu = ref(false);
const filter = reactive<ICustomFilter>({ ...DEFAULT_VALUES });
const getOrgSettlementAccountList = ref<ISelectList[]>([]);

const getOrgSettlementAccount = () => {
  ErpAdmManualService.OrganizationSettlementAccountSelectList(+filter.payerInn).then((res) => {
    getOrgSettlementAccountList.value = res.data;
  });
};
function ClearFilter() {
  Object.assign(filter, DEFAULT_VALUES);
  menu.value = false;
}

const updateOrganization = (e: any) => {
  filter.payerInn = e.inn;
  filter.organizationId = e.id;
  filter.organization = e.fullName;
  getOrgSettlementAccount();
};

const bgColorFunc = (item: any) => {
  if (item.isGroup) {
    return "bg-bgRow";
  }
  return "bg-surface";
};

onMounted(() => {
  getOrgSettlementAccount();
  if (can("BankDocumentViewAll") && !filter.orgSettlementAccountId) {
    notify({
      text: t("selectOrganization"),
      type: "warn"
    });
    return;
  }
});
</script>

<template>
  <UiParentCard>
    <form-table
      :fields="fields"
      :filter="filter"
      :service="ErpReportService"
      :apiName="'GetReportFormN2Actual'"
      :res-data="''"
      :identifier="!can('BankDocumentViewAll')"
      :has-pagination="false"
      :bgColorFunc="bgColorFunc"
    >
      <template #header="{ refresh }">
        <form-table-header hasMenu :filter="filter" @clear-filter="ClearFilter" @refresh="refresh" :can-search="false">
          <template #menu-items>
            <v-row class="mt-6 mb-4 mx-2">
              <v-col cols="12" v-if="can('BankDocumentViewAll')" class="py-0 mb-n4">
                <FormSelectModal
                  v-model="filter.organizationId"
                  v-model:model-title="filter.organization"
                  @update:data="(e:any) => {updateOrganization(e);filter.orgSettlementAccountId= null }"
                  :label="$t('organization')"
                  :placeholder="$t('organization')"
                  :component="OrganizationList"
                  required
                  min-width="80%"
                />
              </v-col>
              <v-col cols="12">
                <form-select
                  v-model="filter.orgSettlementAccountId"
                  :list="getOrgSettlementAccountList"
                  :label="$t('orgSettlementAccountCode')"
                  item-title="code"
                  clearable
                />
              </v-col>

              <v-col class="py-0" cols="6">
                <form-picker clearable class="w-100" v-model:model-value="filter.dateStart" :label="$t('startDate')" :placeholder="$t('startDate')" />
              </v-col>
              <v-col class="py-0" cols="6">
                <form-picker clearable class="w-100" v-model:model-value="filter.dateEnd" :label="$t('endDate')" :placeholder="$t('endDate')" />
              </v-col>
            </v-row>
          </template>
        </form-table-header>
      </template>
      <template #actualExpenseAmount="{ item }">
        {{ parseNumber(item.actualExpenseAmount) }}
      </template>
      <template #accountCashExpenseAmount="{ item }">
        {{ parseNumber(item.accountCashExpenseAmount) }}
      </template>
      <template #budgetAmount="{ item }">
        {{ parseNumber(item.budgetAmount) }}
      </template>
      <template #cashExpenseAmount="{ item }">
        {{ parseNumber(item.cashExpenseAmount) }}
      </template>
      <template #financingAmount="{ item }">
        {{ parseNumber(item.financingAmount) }}
      </template>
      <template #diffAmount="{ item }">
        {{ parseNumber(item.diffAmount) }}
      </template>
      <template #restAmount="{ item }">
        {{ parseNumber(item.restAmount) }}
      </template>
    </form-table>
  </UiParentCard>
</template>
