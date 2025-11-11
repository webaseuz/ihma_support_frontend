<script setup lang="ts">
import i18n from "@/app/config/i18n";
import { useManualStore } from "@/app/config/store/Manual";
import TranslateItems from "@/components/TranslateItems.vue";
import UiParentCard from "@/components/UiParentCard.vue";
import { ISelectList } from "@/models/basic";
import ProductClassifierService from "@/services/info/ProductClassifier.service";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { useNotification } from "@kyvg/vue3-notification";
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { SubmitEventPromise } from "vuetify";

const data = ref<any>();
const loading = ref<boolean>(false);
const route = useRoute();
const manualStore = useManualStore();
manualStore.setStateSelectList();

const router = useRouter();
const notify = useNotification();
const { setError } = useErrorToast();

const saveLoading = ref<boolean>(false);
const asSelectList = ref<ISelectList[]>([]);

const get = () => {
  const id = route.params.id as string;
  loading.value = true;
  ProductClassifierService.Get(Number(id)).then((res) => {
    data.value = res.data;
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
     data.value.isGroup = !!data.value.isGroup ? true : false
    ProductClassifierService.Update(data.value)
      .then(() => {
        notify.notify({
          // @ts-ignore
          text: i18n.global.t("SaveSuccess"),
          type: "success"
        });
        saveLoading.value = false;
        router.push({ name: "ProductClassifier" });
      })
      .catch((err) => {
        setError(err);
        saveLoading.value = false;
      });
  }
};

ProductClassifierService.GetAsSelectList("?isGroup=true").then((res) => {
  asSelectList.value = res.data;
});

const isView = computed(() => {
  return !!route.query.view;
});

get();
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
            <v-col cols="12" lg="3" md="6" class="py-0">
              <form-checkbox :disabled="isView" v-model="data.isGroup" :label="$t('isGroup')"></form-checkbox>
            </v-col>
            <v-col v-if="!data.isGroup" cols="12" lg="3" md="6" class="py-0">
              <form-select :list="asSelectList" :disabled="isView" v-model="data.parentId" :label="$t('parent')"></form-select>
            </v-col>
            <v-col cols="12" lg="3" md="6" class="py-0">
              <form-input :disabled="isView" :label="$t('orderCode')" required v-model="data.orderCode"></form-input>
            </v-col>
            <v-col cols="12" lg="3" md="6" class="py-0">
              <form-input :disabled="isView" :label="data.isGroup ? $t('parentCode') : $t('code')" v-model="data.code" required></form-input>
            </v-col>
            <v-col cols="12" lg="3" md="6" class="py-0">
              <TranslateItems
                :disabled="isView"
                v-model:translates="data.translates"
                column-name="short_name"
                :label="data.isGroup ? $t('parentShortName') : $t('productShortName')"
                v-model:value="data.shortName"
                required
              />
            </v-col>
            <v-col cols="12" lg="3" md="6" class="py-0">
              <TranslateItems
                :disabled="isView"
                required
                v-model:value="data.fullName"
                column-name="full_name"
                v-model:translates="data.translates"
                :label="data.isGroup ? $t('parentFullName') : $t('productFullName')"
              />
            </v-col>
            <v-col cols="12" lg="3" md="6" class="py-0" v-if="+(route.params.id as string) != 0">
              <form-select :disabled="isView" :list="manualStore.stateSelectList" v-model="data.stateId" required :label="$t('state')"></form-select>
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
