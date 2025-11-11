<script lang="ts" setup>
import UiParentCard from "@/components/UiParentCard.vue";
import { IFields, ISelectList } from "@/models/basic";
import { useProject } from "../../store";
import { ref, computed } from "vue";
import { storeToRefs } from "pinia";
import { SubmitEventPromise } from "vuetify";
import { PlusIcon, PencilIcon } from "vue-tabler-icons";
import { useManualStore } from "@/app/config/store/Manual";
import AdmManualService from "@/services/others/admmanual.service";
import { useRoute } from "vue-router";
import { notify } from "@kyvg/vue3-notification";
import { useI18n } from "vue-i18n";
import ProjectService from "@/services/project/project.service";
import AddContractorSettlementAccountId from "../../components/AddContractorSettlementAccountId.vue";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
const { t } = useI18n();
const route = useRoute();
const { setError } = useErrorToast();
const manual = useManualStore();
manual.setRegions();
const store = useProject();
const isView = computed(() => {
  return !!route.query.view;
});
const districtList = ref<ISelectList[]>([]);
const contractorSettlementAccountList = ref<any[]>([]);
const { data } = storeToRefs(store);
const editIndex = ref<number>(-1);
const receiverInn = ref<string>("");
const dataReceiver = ref<any>(null);
const fields = ref<IFields[]>([
  { key: "id", label: "id", sort: false },
  { key: "fullName", label: "fullName", sort: false },
  { key: "inn", label: "innAndPinfl", sort: false },
  { key: "bank", label: "bank", sort: false },
  { key: "contractorSettlementAccount", label: "contractorSettlementAccount", sort: false },
  { key: "region", label: "region", sort: false },
  { key: "district", label: "district", sort: false },
  { key: "action", label: "action", sort: false }
]);
const isSearched = ref<boolean>(false);

const actions: any = {
  isDelete: !!route.query.view ? false : true,
  isEdit: !!route.query.view ? false : true
};

interface Irows {
  region: string;
  district: string;
  fullName: string;
  inn: string;
  pinfl: string;
  accountCode: string;
  bank: string;
  id: number;
  contractorId: number | null;
  contractorSettlementAccountId: number | null;
  regionId: number | null;
  districtId: number | null;
  regionIds : number[]
}

const tabRowDefault: Irows = {
  region: "",
  district: "",
  fullName: "",
  inn: "",
  pinfl: "",
  accountCode: "",
  bank: "",
  id: 0,
  contractorId: null,
  contractorSettlementAccountId: null,
  regionId: null,
  districtId: null,
  regionIds : []
};
const tabRow = ref<any>({});
tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));

const deleteRow = (index: number) => {
  if (!data.value.projectReceivers) return;
  data.value.projectReceivers.splice(index, 1);
};

const editRow = (item: any) => {
  if (!data.value.projectReceivers) return;
  receiverInn.value = item?.inn ? item.inn : item?.pinfl ? item.pinfl : "";
  editIndex.value = data.value.projectReceivers.indexOf(item);
  tabRow.value = JSON.parse(JSON.stringify(item));
  District(tabRow.value.regionId)
};

const addRow = async (submit: SubmitEventPromise) => {
  const { valid } = await submit;
  if (valid) {
    if (editIndex.value > -1) {
      data.value.projectReceivers[editIndex.value] = tabRow.value;
      tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));
      receiverInn.value = "";
      contractorSettlementAccountList.value = [];
      dataReceiver.value = null;
      editIndex.value = -1;
    } else {
      for(var i = 0; i < tabRow.value.regionIds.length; i++){
        data.value.projectReceivers.push({
          ...tabRow.value,
          regionIds : undefined,
          regionId : tabRow.value.regionIds[i],
          region : manual.regions.find((item: ISelectList) => item.value == tabRow.value.regionIds[i])?.text
        });
      }
      console.log(data.value.projectReceivers)
      tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));
      receiverInn.value = "";
      contractorSettlementAccountList.value = [];
      dataReceiver.value = null;
      editIndex.value = -1;
    }
  }
};
function District(regionId: number | string | null) {
  if (regionId) {
    tabRow.value.region = manual.regions.find((e: any) => e.value == regionId)?.text;
    AdmManualService.DistrictSelectList(regionId).then((res: any) => {
      districtList.value = res.data;
    });
  }
}
const clearTabRow = () => {
  tabRow.value = structuredClone(tabRowDefault);
};
const getTitle = (item: any) => `${item.bankMfo} - ${item.accountCode}`;

const receiverInnPinfl = (inn: string) => {
  if (inn.length == 9 || inn.length == 14) {
    ProjectService.InitAndGetWithoutScope(
      inn.length == 9
        ? {
            inn: inn
          }
        : {
            pinfl: inn
          }
    )
      .then((res) => {
        dataReceiver.value = res.data;
        tabRow.value.contractorId = res.data.id;
        contractorSettlementAccountList.value = res.data.settlementAccounts;
        isSearched.value = true;
      })
      .catch((error: any) => {
        setError(error);
      });
  } else {
    notify({
      type: "warn",
      text: t("Enter9and14")
    });
  }
};
const toggle = () => {
  if (!tabRow.value) return;
  if (allCenters.value) {
    tabRow.value.regionIds = [];
  } else {
    tabRow.value.regionIds = manual.regions.map((item) => item.value);
  }
};
const allCenters = computed(() => {
  if (!tabRow.value) return false;
  return tabRow.value.regionIds.length === manual.regions.length;
});
const someCenters = computed(() => {
  if (!tabRow.value) return false;
  return tabRow.value.regionIds.length > 0 && tabRow.value.regionIds.length < manual.regions.length;
});
</script>

<template>
  <div>
    <UiParentCard class="mt-4" :title="$t('projectReceivers')">
      <FormTabRow
        class="mb-4"
        :fields="fields"
        :items="data.projectReceivers"
        v-model:editIndex="editIndex"
        @deleteTabRow="deleteRow"
        @editTabRow="editRow"
        @clearTabRow="clearTabRow"
        :actions="actions"
      >
        <v-form v-if="!isView" @submit.prevent="addRow" class="mb-4">
          <v-row class="align-center mt-4">
            <v-col cols="12" lg="4" md="6" class="mb-5">
              <form-input
                :label="$t('receiverInn')"
                v-model="receiverInn"
                append-inner-icon="mdi-magnify"
                @appendInner="() => receiverInnPinfl(receiverInn)"
                v-mask="['#########', '##############']"
              >
              </form-input>
            </v-col>
            <v-col v-if="!!dataReceiver" cols="12" lg="4" md="6" class="py-0 mb-6">
              <form-input disabled :label="$t('receiverName')" v-model="dataReceiver.fullName"></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0" v-if="contractorSettlementAccountList?.length && isSearched">
              <form-select
                :list="contractorSettlementAccountList"
                v-model="tabRow.contractorSettlementAccountId"
                :label="$t('contractorSettlementAccount')"
                itemValue="id"
                :itemTitle="getTitle"
                @update:model-value="(id: number) => {
                  tabRow.contractorSettlementAccount = contractorSettlementAccountList.find((e: any) => e.id == id)?.accountCode;
                  tabRow.bank = contractorSettlementAccountList.find((e: any) => e.id == id)?.bank;
                  tabRow.fullName = dataReceiver.fullName;
                  tabRow.inn = dataReceiver.inn;
                  tabRow.pinfl = dataReceiver.pinfl;
                  tabRow.contractorId = dataReceiver.id;
                }"
                :placeholder="$t('contractorSettlementAccount')"
                clearable
                @clear="() => {}"
                required
              >
              </form-select>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0" v-if="receiverInn && isSearched">
              <AddContractorSettlementAccountId :contractorId="tabRow.contractorId" @change="receiverInnPinfl(receiverInn)" />
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-1" v-if="editIndex == -1">
              <form-select
                :list="manual.regions"
                v-model="tabRow.regionIds"
                :label="$t('region')"
                :placeholder="$t('region')"
                clearable
                required
                multiple
              >
              <template v-slot:prepend-item>
                <v-list-item :title="$t('selectAll')"  @click="toggle">
                  <template v-slot:prepend>
                    <v-checkbox-btn :indeterminate="someCenters && !allCenters" :model-value="allCenters"></v-checkbox-btn>
                  </template>
                </v-list-item>
                <v-divider class="mt-2"></v-divider>
              </template>
              </form-select>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-1" v-if="editIndex > -1">
              <form-select
                :list="manual.regions"
                v-model="tabRow.regionId"
                :label="$t('region')"
                :placeholder="$t('region')"
                clearable
                required
                disabled
              >
              </form-select>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="mb-6" v-if="editIndex > -1">
              <form-select
                :list="districtList"
                @update:model-value="(id:number)=>{
                tabRow.district = districtList.find((e:any)=> e.value == id)?.text
              }"
                v-model="tabRow.districtId"
                :label="$t('district')"
                :placeholder="$t('district')"
                clearable
              >
              </form-select>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-1">
              <v-btn
                type="submit"
                color="success"
                class="mt-5"
                :text="editIndex > -1 ? $t('editRow') : $t('AddRow')"
                :prepend-icon="editIndex > -1 ? PencilIcon : PlusIcon"
              />
            </v-col>
          </v-row>
        </v-form>
        <template #contractorSettlementAccount="{ item }">
          <th>
            <span>{{ !!item.contractorSettlementAccount ? item.contractorSettlementAccount : item.accountCode }}</span>
          </th>
        </template>

        <template #inn="{ item }">
          <th>
            <span>{{ !!item.inn ? item.inn : item.pinfl }}</span>
          </th>
        </template>
      </FormTabRow>
    </UiParentCard>
  </div>
</template>
