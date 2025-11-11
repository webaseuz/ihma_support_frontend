<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import UiParentCard from "@/components/UiParentCard.vue";
import { IFields } from "@/models/basic";
import FormTableHeader from "@/components/form/FormTableHeader.vue";
import { PlusIcon, MinusIcon } from "vue-tabler-icons";
import FormSelectModal from "@/components/form/FormSelectModal.vue";
import { useGlobal } from "@/composables/useGlobal";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import Pagination from "@/components/form/Pagination.vue";
import { useAdmManualStore } from "@/app/config/store/AdmManual";
import { useAuth } from "@/app/config/store/auth";
import ErpReportService from "@/services/report/ErpReport.service";
import OrganizationList from "@/views/project/project/widgets/OrganizationList.vue";
import ErpAdmManualService from "@/services/others/erpadmmanual.service";

const AdmManualStore = useAdmManualStore();
const { can } = useAuth();
const { setError } = useErrorToast();
const { parseNumber, getAsboColor } = useGlobal();

const loading = ref<boolean>(false);

const fields: IFields[] = [
  { key: "treasId", label: "treasId", sort: true },
  { key: "documentType", label: "passportParams.documentType", sort: true },
  { key: "contractorName", label: "contractor", sort: true },
  { key: "contractorInn", label: "innPinfl", sort: true },
  { key: "contractorBankAccount", label: "contractorBankAccount", sort: true },
  { key: "contractorBankCode", label: "contractorBankCode", sort: true, isAmount: true },
  { key: "contractNumber", label: "contractNumber", sort: true },
  { key: "contractOn", label: "contractDate", sort: true },
  { key: "regNumber", label: "regNumber", sort: true },
  { key: "regOn", label: "dateOut", sort: true },
  { key: "beginDate", label: "beginDate", sort: true },
  { key: "regSum", label: "summ", sort: true, isAmount: true, tdClass: "text-right" },
  { key: "itemOfExpense", label: "itemOfExpense", sort: true },
  { key: "ticket", label: "investId", sort: true },
  { key: "deliverTime", label: "deliverTime", sort: true },
  { key: "treasStatus", label: "status", sort: true },
  { key: "id", label: "id", sort: true }
];

const detailFields: IFields[] = [
  { key: "positionNumber", label: "positionNumber", sort: true, thColSpan: 3 },
  { key: "specificationCode", label: "specificationCode", sort: true, thColSpan: 3 },
  { key: "specificationName", label: "specificationName", sort: true, thColSpan: 4 },
  { key: "unitOfMeasure", label: "unitOfMeasure", sort: true, thColSpan: 2 },
  { key: "price", label: "price", sort: true, isAmount: true, thColSpan: 2 },
  { key: "totalSum", label: "summ", sort: true, isAmount: true, thColSpan: 2 },
  { key: "itemOfExpense", label: "itemOfExpense", sort: true, thColSpan: 2 }
];

const DEFAULT_VALUES = reactive({
  payerInn: "",
  startDate: new Date(new Date().getFullYear(), 0, 1).toLocaleDateString("ru-RU"),
  endDate: new Date().toLocaleDateString("ru-RU"),
  page: 1,
  pageSize: 20,
  totalRows: 0,
  type: 0,
  settlementAccountId: 0,
  organizationId: null,
  organization: "",
  treasId: null,
  contractorName: "",
  contractorInn: "",
  contractNumber: "",
  contractOn: "",
  itemOfExpense: "",
  ticket: null
});

const filter = reactive({ ...DEFAULT_VALUES });
const data = ref<any>(null);

const handleClearFilter = () => {
  Object.assign(filter, DEFAULT_VALUES);
  getData();
};
AdmManualStore.fetchRegionSelectList();

const getOrgSettlementAccountList = ref<any[]>([]);
const getOrgSettlementAccount = () => {
  if (filter.payerInn) {
    ErpAdmManualService.OrganizationSettlementAccountSelectList(+filter.payerInn).then((res) => {
      getOrgSettlementAccountList.value = res.data;
    });
  }
};

const updateOrganization = (e: any) => {
  filter.payerInn = e.inn;
  filter.organizationId = e.id;
  filter.organization = e.fullName;
  getOrgSettlementAccount();
};

const getData = () => {
  loading.value = true;
  ErpReportService.ContractRegistration(filter)
    .then((res) => {
      data.value = res.data.rows;
      filter.totalRows = res.data.total;
    })
    .catch((err) => {
      setError(err);
    })
    .finally(() => {
      loading.value = false;
    });
};

const getDetails = (item: any) => {
  item.isOpen = !item.isOpen;
  if (item.isOpen) {
    ErpReportService.GetContractRegistrationSpecifications(item.id)
      .then((res) => {
        item.divisions = res.data;
      })
      .catch((err) => {
        setError(err);
      });
  }
};

onMounted(() => {
  getOrgSettlementAccount();
  getData();
});
</script>

<template>
  <UiParentCard>
    <filter-page :filter="filter">
      <template #default>
        <form-table-header
            hasMenu
            :filter="filter"
            @refresh="getData"
            @clearFilter="handleClearFilter"
            :can-create="false"
            :can-search="false"
        >
          <template #menu-items>
            <v-row class="mt-4 mx-2">
              <v-col cols="12" v-if="can('ContractRegistrationViewAll')" class="py-0 mb-n4">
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
                <v-text-field v-model="filter.treasId" :label="$t('treasId')" type="number" clearable />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="filter.contractorName" :label="$t('contractor')" clearable />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="filter.contractorInn" :label="$t('innPinfl')" clearable />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="filter.contractNumber" :label="$t('contractNumber')" clearable />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field v-model="filter.itemOfExpense" :label="$t('itemOfExpense')" clearable />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="filter.ticket" :label="$t('investId')" type="number" clearable />
              </v-col>

              <v-col cols="12" sm="6">
                <form-picker v-model="filter.startDate" :label="$t('startDate')" clearable />
              </v-col>
              <v-col cols="12" sm="6">
                <form-picker v-model="filter.endDate" :label="$t('endDate')" clearable />
              </v-col>
              <v-col cols="12" sm="6">
                <form-picker v-model="filter.contractOn" :label="$t('contractDate')" clearable />
              </v-col>
            </v-row>
          </template>
        </form-table-header>
        <div>
          <v-table>
            <thead>
              <tr>
                <th class="border font-weight-black"></th>
                <th class="border font-weight-black" v-for="field in fields">{{ $t(field.label) }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="(!loading && data && data.length == 0) || (!loading && !data)">
                <td :class="[`font-weight-bold h5 text-center bg-light`]" :colspan="fields.length + 1">
                  <div>
                    {{ $t("NotFound") }}
                  </div>
                </td>
              </tr>
              <template v-for="(org, orgIndex) in data" :key="orgIndex">
                <tr class="bg-gray-100 font-bold" :class="{ 'bg-lightsuccess': org.treasStatusId == 24 }">
                  <td class="border text-center" style="width: 60px">
                    <div @click="getDetails(org)" class="cursor-pointer h2">
                      <MinusIcon v-if="org.isOpen" size="20" />
                      <PlusIcon v-else size="20" />
                    </div>
                  </td>
                  <th class="border" v-for="field in fields" :class="field.tdClass">
                    <v-chip class="font-weight-bold px-2 mr-2" rounded="lg" size="small" v-if="field.key == 'treasStatus'" :color="getAsboColor(org)">
                      <span style="white-space: nowrap">
                        {{ org[field.key] }}
                      </span>
                    </v-chip>
                    <span v-else-if="field.key == 'contractorInn'">
                      {{ org.contractorInn == "000000000" ? org.contractorPinfl : org.contractorInn }}
                    </span>
                    <span v-else>
                      {{ field.isAmount ? parseNumber(org[field.key]) : org[field.key] }}
                    </span>
                  </th>
                </tr>
                <template v-if="org.isOpen">
                  <tr>
                    <th v-for="field in detailFields" :colspan="field.thColSpan" class="border">
                      {{ $t(field.label) }}
                    </th>
                  </tr>
                  <tr v-for="(division, divIndex) in org.divisions" :key="divIndex">
                    <td v-for="field in detailFields" :colspan="field.thColSpan" class="border">
                      {{ field.isAmount ? parseNumber(division[field.key]) : division[field.key] }}
                    </td>
                  </tr>
                </template>
              </template>
            </tbody>
          </v-table>
        </div>
        <Pagination :filter="filter" @getData="getData" v-if="Math.ceil(filter.totalRows / filter.pageSize)"></Pagination>
      </template>
    </filter-page>
  </UiParentCard>
</template>
