<script lang="ts" setup>
import { computed, nextTick, ref } from "vue";
import { useMarketingResearch } from "../../store";
import { storeToRefs } from "pinia";
import { useRoute } from "vue-router";
import UiParentCard from "@/components/UiParentCard.vue";
import FormCurrency from "@/components/FormCurrency.vue";
import MarketingResearchService from "@/services/project/MarketingResearch.service";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { useGlobal } from "@/composables/useGlobal";

const route = useRoute();
const isView = computed(() => {
  return !!route.query.view;
});
const store = useMarketingResearch();
const { data } = storeToRefs(store);
const { forceFileDownload } = useGlobal();
const { setError } = useErrorToast();

const OfferfileInput = ref<HTMLInputElement | null>(null);
const downloadLoading = ref<boolean>(false);
const downloadId = ref<null | string>(null);

const openFilePicker = () => {
  nextTick(() => OfferfileInput.value?.click());
};
const processFiles = async (event: any) => {
  const file = event.target.files[0];
  if (!file) return;
  const extension = file.name.split(".").pop().toLowerCase();

  const formData = new FormData();
  formData.append("files", file);
  const res: any = await MarketingResearchService.UploadExpertiseConclusionFiles(formData);

  const newElement = {
    id: res.data[0]?.fileId,
    fileName: res.data[0]?.fileName,
    ColumnName: res.data[0]?.fileName,
    extension: extension
  };
  data.value.expertiseConclusion.files.push(newElement);
};
const downFile = async (file: any) => {
  downloadLoading.value = true;
  downloadId.value = file.id;
  MarketingResearchService.DownloadExpertiseConclusionFile(file.id)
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
const removeFile = async (file: any, index: number) => {
  MarketingResearchService.DeleteExpertiseConclusionFile(file.id)
    .then((res) => {
      data.value.expertiseConclusion.files.splice(index, 1);
    })
    .catch((err) => {
      setError(err);
    });
};
</script>

<template>
  <div>
    <UiParentCard :title="$t('expertiseConclusion')" class="mb-4">
      <v-row class="ma-0">
        <v-col cols="12" lg="4" md="6" class="py-1">
          <form-currency :label="$t('amount')" :decimals="2" required :disabled="isView"
            v-model:value="data.expertiseConclusion.amount"></form-currency>
        </v-col>

        <v-col cols="12">
          <v-btn v-if="!isView" @click="openFilePicker" color="success"> <v-icon> mdi-file </v-icon> {{ $t("selectFile")
            }} </v-btn>
          <input type="file" @change="
            (event) => {
              processFiles(event);
            }
          " ref="OfferfileInput" class="hidden-input" :multiple="true" accept=".pdf,image/*" />
          <v-chip v-for="(file, index) in data.expertiseConclusion.files" :key="index" @click.stop="downFile(file)" class="ma-2"
            color="info">
            <span v-if="downloadLoading && downloadId == file.id"><v-progress-circular style="width: 25px"
                indeterminate></v-progress-circular></span>
            <span v-else>{{ file.fileName }}</span>
            <v-icon v-if="!isView" @click.stop="removeFile(file, index)" class="ml-1">mdi-close-circle-outline</v-icon>
          </v-chip>
        </v-col>
      </v-row>
    </UiParentCard>
  </div>
</template>
<style scoped>
.hidden-input {
  display: none;
}
</style>