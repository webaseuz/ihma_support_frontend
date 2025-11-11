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
import { notify } from "@kyvg/vue3-notification";
import { useI18n } from "vue-i18n";

const { forceFileDownload } = useGlobal();
const { setError } = useErrorToast();
const { t } = useI18n();
const route = useRoute();
const store = useMarketingResearch();
const { data } = storeToRefs(store);
const editIndex = ref<number>(-1);
const OfferfileInput = ref<HTMLInputElement | null>(null);
const downloadLoading = ref<boolean>(false);
const downloadId = ref<null | string>(null);
const fields = ref<IFields[]>([
  { key: "id", label: "id", sort: false },
  { key: "title", label: "OpenSourcesTitle", sort: false },
  { key: "link", label: "link", sort: false },
  { key: "price", label: "price", sort: false, isAmount : true },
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
  title: "" as string,
  link: "" as string,
  price: null as null | string | number,
  files: [] as any
};
const tabRow = ref<any>({});
tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));

const deleteRow = (index: number) => {
  if (!data.value.marketingResearchOpenSources) return;
  data.value.marketingResearchOpenSources.splice(index, 1);
};

const editRow = (item: any) => {
  if (!data.value.marketingResearchOpenSources) return;
  editIndex.value = data.value.marketingResearchOpenSources.indexOf(item);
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
      data.value.marketingResearchOpenSources[editIndex.value] = tabRow.value;
    } else {
      data.value.marketingResearchOpenSources.push(tabRow.value);
    }
    tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));
    editIndex.value = -1;
  }
};
const clearTabRow = () => {
  tabRow.value = structuredClone(tabRowDefault);
};

const processFiles = async (event: any) => {
  const file = event.target.files[0];
  if (!file) return;
  const extension = file.name.split(".").pop().toLowerCase();

  const formData = new FormData();
  formData.append("files", file);
  const res: any = await MarketingResearchService.UploadOpenSourceFiles(formData);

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
  MarketingResearchService.DownloadOpenSourceFile(file.id)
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
  MarketingResearchService.DeleteOpenSourceFile(file.id)
    .then((res) => {
      tabRow.value.files.splice(index, 1);
    })
    .catch((err) => {
      setError(err);
    });
};
</script>

<template>
  <div>
    <FormTabRow
      :title="$t('marketingResearchOpenSources')"
      class="mb-4"
      :fields="fields"
      :items="data.marketingResearchOpenSources"
      v-model:editIndex="editIndex"
      @deleteTabRow="deleteRow"
      @editTabRow="editRow"
      @clearTabRow="clearTabRow"
      :actions="actions"
    >
      <v-form v-if="!isView" @submit.prevent="addRow" class="mb-4">
        <v-row class="align-center mt-4">
          <v-col cols="12" md="6" class="py-0">
            <form-input :label="$t('OpenSourcesTitle')" required v-model="tabRow.title"></form-input>
          </v-col>
          <v-col cols="12" md="6" class="py-0">
            <form-input :label="$t('OpenSourcesLink')" required v-model="tabRow.link"></form-input>
          </v-col>
          <v-col cols="12" md="6" class="py-0">
            <!-- <form-input :label="$t('OpenSourcesPrice')" type="number" required v-model="tabRow.price"></form-input> -->
            <form-currency :label="$t('OpenSourcesPrice')" type="number" required v-model:value="tabRow.price"></form-currency>
          </v-col>
          <v-col cols="12" class="py-0">
            <v-btn v-if="!isView" @click="openFilePicker" color="success"> <v-icon> mdi-file </v-icon> {{ $t("selectFile") }} </v-btn>

            <v-chip v-for="(file, index) in tabRow.files" :key="index" @click.stop="downFile(file)" class="ma-2" color="info">
              <span v-if="downloadLoading && downloadId == file.id"
                ><v-progress-circular style="width: 25px" indeterminate></v-progress-circular
              ></span>
              <span v-else>{{ file.fileName }}</span>
              <v-icon v-if="!isView" @click.stop="removeFile(file, index)" class="ml-1">mdi-close-circle-outline</v-icon>
            </v-chip>
          </v-col>
          <v-col cols="12" lg="3" md="4" class="py-1 mt-5">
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
    <!--  -->
  </div>
</template>
<style scoped>
.hidden-input {
  display: none;
}
</style>
