<script lang="ts" setup>
import { IFields } from "@/models/basic";
import { useMarketingResearch } from "../../store";
import { ref, computed, nextTick } from "vue";
import { storeToRefs } from "pinia";
import { SubmitEventPromise } from "vuetify";
import { PlusIcon, PencilIcon } from "vue-tabler-icons";
import { useRoute } from "vue-router";
import MarketingResearchService from "@/services/project/MarketingResearch.service";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { useGlobal } from "@/composables/useGlobal";
import ProjectService from "@/services/project/project.service";
import { notify } from "@kyvg/vue3-notification";
import { useI18n } from "vue-i18n";

// import AddContractorSettlementAccountId from "@/views/project/project/components/AddContractorSettlementAccountId.vue";
const { forceFileDownload } = useGlobal();
const { setError } = useErrorToast();
const { t } = useI18n();

const route = useRoute();
const store = useMarketingResearch();
const { data, sourceTypeList } = storeToRefs(store);
const editIndex = ref<number>(-1);
const OfferfileInput = ref<HTMLInputElement | null>(null);
const downloadLoading = ref<boolean>(false);
const contractorSettlementAccountList = ref<any[]>([]);
const isSearched = ref<boolean>(false);
const downloadId = ref<null | string>(null);
const fields = ref<IFields[]>([
  { key: "id", label: "id", sort: false },
  { key: "sourceType", label: "sourceType", sort: false },
  { key: "contractorInn", label: "inn", sort: false },
  { key: "contractor", label: "contractor", sort: false },
  { key: "offerPrice", label: "offerPrice", sort: false, isAmount : true },
  { key: "files", label: "files", sort: false },
  { key: "action", label: "action", sort: false }
]);
const isView = computed(() => {
  return !!route.query.view;
});
const actions: any = {
  isDelete: !!route.query.view ? false : true,
  isEdit: !!route.query.view ? false : true
};

const tabRowDefault = {
  id: 0 as number,
  details: "" as string,
  sourceType: "" as string,
  contractorInn: "" as string,
  contractor: "" as string,
  offerPrice: null as number | null,
  sourceTypeId: null as number | null,
  files: [] as any
};
const tabRow = ref<any>({});
tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));

const deleteRow = (index: number) => {
  if (!data.value.marketingResearchCommercialOffers) return;
  data.value.marketingResearchCommercialOffers.splice(index, 1);
};

const editRow = (item: any) => {
  if (!data.value.marketingResearchCommercialOffers) return;
  editIndex.value = data.value.marketingResearchCommercialOffers.indexOf(item);
  tabRow.value = JSON.parse(JSON.stringify(item));
};

const addRow = async (submit: SubmitEventPromise) => {
  const { valid } = await submit;
  if (valid) {
    if(tabRow.value.files.length == 0){
      notify({
        type: "warn",
        title: "Warning",
        text: t('notSelectedFile')
      });
      return;
    }
    if (editIndex.value > -1) {
      data.value.marketingResearchCommercialOffers[editIndex.value] = tabRow.value;
    } else {
      data.value.marketingResearchCommercialOffers.push(tabRow.value);
    }
    tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));
    editIndex.value = -1;
  }
};
const clearTabRow = () => {
  tabRow.value = structuredClone(tabRowDefault);
};
const sourceTypeFunc = (id: number) => {
  tabRow.value.sourceType = sourceTypeList.value.find((e) => e.value == id)?.text;
};

const processFiles = async (event: any) => {
  const file = event.target.files[0];
  if (!file) return;
  const extension = file.name.split(".").pop().toLowerCase();

  const formData = new FormData();
  formData.append("files", file);
  const res: any = await MarketingResearchService.UploadCommercialOfferFiles(formData);

  const newElement = {
    id: res.data[0]?.fileId,
    fileName: res.data[0]?.fileName,
    ColumnName: res.data[0]?.fileName,
    extension: extension
  };
  tabRow.value.files.push(newElement);
};
const downFile = async (file: any) => {
  downloadLoading.value = true;
  downloadId.value = file.id;
  MarketingResearchService.DownloadCommercialOfferFile(file.id)
    .then((res) => {
      forceFileDownload(res, `${file.fileName}`);
    })
    .catch((err) => {
      setError(err);
    })
    .finally(() => {
      downloadLoading.value = false;
      downloadId.value = "";
    });
};

const openFilePicker = () => {
  nextTick(() => OfferfileInput.value?.click());
};
const removeFile = async (file: any, index: number) => {
  MarketingResearchService.DeleteCommercialOfferFile(file.id)
    .then((res) => {
      tabRow.value.files.splice(index, 1);
    })
    .catch((err) => {
      setError(err);
    });
};

const innLoading = ref<boolean>(false)
const receiverInnPinfl = (inn: string) => {
  innLoading.value = true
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
        tabRow.value.contractor = res.data.fullName;
        tabRow.value.contractorId = res.data.id;
        contractorSettlementAccountList.value = res.data.settlementAccounts;
        isSearched.value = true;
      })
      .catch((error: any) => {
        setError(error);
      }).finally(() => {
        innLoading.value = false
      });
  }
};
</script>

<template>
  <div>
    <FormTabRow
      :title="$t('marketingResearchCommercialOffers')"
      class="mb-4"
      :fields="fields"
      :items="data.marketingResearchCommercialOffers"
      v-model:editIndex="editIndex"
      @deleteTabRow="deleteRow"
      @editTabRow="editRow"
      @clearTabRow="clearTabRow"
      :actions="actions"
    >
      <v-form v-if="!isView" @submit.prevent="addRow" class="mb-4">
        <v-row class="align-center mt-4">
          <v-col cols="12" md="6" class="py-0">
            <form-select
              class="mr-2"
              v-model="tabRow.sourceTypeId"
              :label="$t('sourceType')"
              :list="sourceTypeList"
              @update:model-value="sourceTypeFunc"
              required
            />
          </v-col>
          <v-col v-if="tabRow.sourceTypeId != 2" cols="12" md="6" class="py-0">
            <form-input
              :label="$t('inn')"
              required
              :disabled="isView"
              type="number"
              v-mask="['#########', '##############']"
              append-inner-icon="mdi-magnify"
              v-model="tabRow.contractorInn"
              :loading="innLoading"
              @appendInner="() => receiverInnPinfl(tabRow.contractorInn)"
            ></form-input>
          </v-col>
          <!-- <v-col cols="12" md="6" class="py-0" v-if="contractorSettlementAccountList?.length">
            <form-select
              :list="contractorSettlementAccountList"
              v-model="tabRow.contractorSettlementAccountId"
              :label="$t('contractorSettlementAccount')"
              itemValue="id"
              itemTitle="accountCode"
              @update:model-value="(id: number) => {
                  tabRow.contractorSettlementAccount = contractorSettlementAccountList.find((e: any) => e.id == id)?.accountCode;
                }"
              :placeholder="$t('contractorSettlementAccount')"
              clearable
              @clear="() => {}"
              required
            >
            </form-select>
          </v-col>
          <v-col cols="12" md="6" class="py-0" v-if="tabRow.inn && isSearched">
            <AddContractorSettlementAccountId :contractorId="tabRow.contractorId" @change="receiverInnPinfl(tabRow.inn)" />
          </v-col> -->
          <v-col cols="12" md="6" class="py-0">
            <form-input :label="$t('account')" required :disabled="isView" v-model="tabRow.contractor"></form-input>
          </v-col>
          <v-col cols="12" md="6" class="py-0">
            <!-- <form-input :label="$t('offerPrice')" type="number" required :disabled="isView" v-model="tabRow.offerPrice"></form-input> -->
            <form-currency :label="$t('offerPrice')" :decimals="2" required :disabled="isView" v-model:value="tabRow.offerPrice"></form-currency>
          </v-col>
          <v-col cols="12" class="py-0">
            <form-input :label="$t('details')" type="textarea" :disabled="isView" v-model="tabRow.details"></form-input>
          </v-col>
          <v-col cols="12" class="py-0 mt-4">
            <v-btn v-if="!isView" @click="openFilePicker" color="success"> <v-icon> mdi-file </v-icon> {{ $t("selectFile") }} </v-btn>

            <v-chip v-for="(file, index) in tabRow.files" :key="index" @click.stop="downFile(file)" class="ma-2" color="info">
              <span v-if="downloadLoading && downloadId == file.id"
                ><v-progress-circular style="width: 25px" indeterminate></v-progress-circular
              ></span>
              <span v-else>{{ file.fileName }}</span>
              <v-icon v-if="!isView" @click.stop="removeFile(file, index)" class="ml-1">mdi-close-circle-outline</v-icon>
            </v-chip>
          </v-col>
          <v-col cols="12" lg="3" md="4" class="py-1">
            <v-btn
              type="submit"
              color="success"
              :text="editIndex > -1 ? $t('editRow') : $t('AddRow')"
              :prepend-icon="editIndex > -1 ? PencilIcon : PlusIcon"
            />
          </v-col>
        </v-row>
      </v-form>

      <template #files="{ item }">
        <th>
          <div>
            <v-chip v-for="(file, index) in item.files" :key="index" @click.stop="downFile(file)" class="ma-2" color="info">
              <span>{{ file.fileName }}</span>
            </v-chip>
          </div>
        </th>
      </template>
    </FormTabRow>

    <input
      type="file"
      @change="
        (event) => {
          processFiles(event);
        }
      "
      ref="OfferfileInput"
      class="hidden-input"
      :multiple="true"
      accept=".pdf,image/*"
    />
  </div>
</template>
<style scoped>
.hidden-input {
  display: none;
}
</style>
