<script setup lang="ts">
import i18n from "@/app/config/i18n";
import { useManualStore } from "@/app/config/store/Manual";
import UiParentCard from "@/components/UiParentCard.vue";
import { ISelectList } from "@/models/basic";
import ProjectBaseDocService from "@/services/project/projectBaseDoc.service";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { useNotification } from "@kyvg/vue3-notification";
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { SubmitEventPromise } from "vuetify";
import { IData } from "./types";
import ManualService from "@/services/others/manual.service";

interface IProps {
  isView: boolean;
}

defineProps<IProps>();

const route = useRoute();
const manualStore = useManualStore();
const router = useRouter();
const notify = useNotification();
const { setError } = useErrorToast();

const data = ref<IData | null>(null);
const loading = ref<boolean>(false);

const saveLoading = ref<boolean>(false);
const decreeTypeList = ref<ISelectList[]>([]);

const getData = () => {
  const id = route.params.id as string;
  loading.value = true;
  ProjectBaseDocService.Get(Number(id)).then((res) => {
    data.value = res.data;
    loading.value = false;
  });
};

const save = async (submit: SubmitEventPromise) => {
  const { valid, errors } = await submit;
  if (errors && errors.length > 0) {
    document.getElementById(errors[0].id as string)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "center"
    });
  }

  if (valid) {
    saveLoading.value = true;
    ProjectBaseDocService.Update(data.value)
      .then(() => {
        notify.notify({
          text: i18n.global.t("SaveSuccess"),
          type: "success"
        });
        router.push({ name: "ProjectBaseDoc" });
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        saveLoading.value = false;
      });
  }
};
const setDecreeType = () => {
  ManualService.DecreeTypeSelectList().then((res) => {
    decreeTypeList.value = res.data;
  });
};

onMounted(() => {
  setDecreeType();
  manualStore.setStateSelectList();
  getData();
});
</script>

<template>
  <div>
    <UiParentCard class="text-center" v-if="loading">
      <v-progress-circular indeterminate></v-progress-circular>
    </UiParentCard>
    <template v-if="data && !loading">
      <v-form @submit.prevent="save">
        <UiParentCard>
          <v-row class="my-0">
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('docOn')" disabled v-model="data.docOn" required></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('docNumber')" disabled v-model="data.docNumber" required></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('decreeName')" :disabled="isView" v-model="data.decreeName" required></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('decreeNumber')" :disabled="isView" mask="###" required v-model="data.decreeNumber"></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-picker v-model="data.decreeOn" :disabled="isView" required :label="$t('decreeOn')" clearable />
            </v-col>
            <v-col cols="12" lg="4" class="py-0">
              <form-select class="mr-2" :disabled="isView" v-model="data.decreeTypeId" :label="$t('decreeType')" :list="decreeTypeList" required />
            </v-col>
            <v-col cols="12" class="py-0">
              <form-input class="mr-2" :disabled="isView" v-model="data.details" :label="$t('details')" type="textarea" />
            </v-col>

            <v-col cols="12" lg="8" class="py-0">
              <v-card elevation="0" class="mt-3">
                <custom-file-attach
                  :isView="isView"
                  required
                  v-model="data.files"
                  :filter="{ tableId: data.tableId, docOn: new Date().toLocaleDateString('ru-RU') }"
                >
                </custom-file-attach>
              </v-card>
            </v-col>
          </v-row>
        </UiParentCard>
        <v-row class="mt-4 px-3">
          <v-btn color="error" @click="router.back()" variant="flat" :text="$t('Back')" />
          <v-spacer />
          <v-btn color="success" v-if="!isView" :loading="saveLoading" variant="flat" type="submit" :text="$t('Save')" />
        </v-row>
      </v-form>
    </template>
  </div>
</template>
