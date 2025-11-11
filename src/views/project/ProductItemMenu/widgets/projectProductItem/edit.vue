<script setup lang="ts">
import { useManualStore } from "@/app/config/store/Manual";
import UiParentCard from "@/components/UiParentCard.vue";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import CustomFileAttach from "@/components/customFileAttach.vue";
import { onMounted, ref, computed } from "vue";
import ProjectProductItemService from "@/services/project/ProjectProductItem.service";
import { useRoute, useRouter } from "vue-router";
import { SubmitEventPromise } from "vuetify";
import { useFormatter } from "@/utils/helpers/formatter";
import { notify } from "@kyvg/vue3-notification";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const { handleDate } = useFormatter();
const route = useRoute();

const loading = ref<boolean>(false);
const saveLoading = ref<boolean>(false);
const manualStore = useManualStore();
manualStore.setStateSelectList();
const router = useRouter();
const { setError } = useErrorToast();
const data = ref<any>();

const get = (id: number) => {
  loading.value = true;
  ProjectProductItemService.Get(id)
    .then((res) => {
      data.value = res.data;
      data.value.ownerId = Number(route.query.ownerId);
    })
    .catch((err) => {
      setError(err);
    })
    .finally(() => {
      loading.value = false;
    });
};

const save = async (submit: SubmitEventPromise) => {
  const { valid, errors } = await submit;
  if (errors && errors.length > 0) {
    document
      // @ts-ignore
      .getElementById(errors[0].id)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "center"
      });
  }

  if (valid) {
    saveLoading.value = true;
    ProjectProductItemService.Update(data.value)
      .then(() => {
        notify({
          type: "success",
          text: t("success")
        });
        router.back();
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        saveLoading.value = false;
      });
  }
};
// const customRules = [
//   (value: any) => {
//     if (value) return true;
//     // @ts-ignore
//     return t("fieldNotEmpty");
//   }
// ];


onMounted(() => {
  const id = +route.params.id;
  get(id);
 
});


const isView = computed(() => {
  return !!route.query.view;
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
          <v-row class="mb-3">
            <v-col cols="12" md="6" class="py-0">
              <form-input :label="$t('texParamName')" required :disabled="isView" v-model="data.title"></form-input>
            </v-col>
            

            <v-col cols="12" class="py-0">
              <v-card elevation="0">
                <h4 class="my-4">{{ $t("UploadFile") }}</h4>
                <custom-file-attach :isView="isView" required disabled v-model="data.files"
                  :filter="{ tableId: data.tableId || 2564, docOn: handleDate(new Date()) }">
                </custom-file-attach>
              </v-card>
            </v-col>
          </v-row>
        </UiParentCard>

        <v-row class="mt-4 px-3">
          <v-btn color="error" @click="router.back()" variant="flat" :text="$t('Back')" />
          <v-spacer />
          <v-btn v-if="!isView" color="success" :loading="saveLoading" variant="flat" type="submit"
            :text="$t('Save')" />
        </v-row>
      </v-form>
    </template>
  </div>
</template>
