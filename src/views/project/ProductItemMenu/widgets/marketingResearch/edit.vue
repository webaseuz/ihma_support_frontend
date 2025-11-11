<script setup lang="ts">
import { useManualStore } from "@/app/config/store/Manual";
import UiParentCard from "@/components/UiParentCard.vue";
import { useMarketingResearch } from "./store";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { onMounted, onUnmounted, ref, defineAsyncComponent, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { SubmitEventPromise } from "vuetify";
import { storeToRefs } from "pinia";
import projectProduct from "./widgets/projectProduct.vue";
import FormSelectModal from "@/components/form/FormSelectModal.vue";
import { ISelectList } from "@/models/basic";
import { notify } from "@kyvg/vue3-notification";
import {useI18n} from 'vue-i18n';
import FormCurrency from "@/components/FormCurrency.vue";
import { useGlobal } from "@/composables/useGlobal";
import AdmManualService from "@/services/others/admmanual.service";

const { parseNumber } = useGlobal();
const { t } = useI18n();
const store = useMarketingResearch();
const { data, loading, saveLoading, purchaseTypeList, enktList } = storeToRefs(store);
const route = useRoute();
const manualStore = useManualStore();
manualStore.setStateSelectList();
const router = useRouter();
const { setError } = useErrorToast();
const tab = ref<0 | 1>(0);
const measureTypeList = ref<ISelectList[]>([]);
const tabs = [
  {
    title: "marketingResearchCommercialOffers",
    value: 0,
    component: defineAsyncComponent(() => import("./widgets/marketingResearchCommercialOffers/index.vue"))
  },
  {
    title: "marketingResearchOpenSources",
    value: 1,
    component: defineAsyncComponent(() => import("./widgets/marketingResearchOpenSources/index.vue"))
  },
  {
    title: "marketingResearchProtocol",
    value: 2,
    component: defineAsyncComponent(() => import("./widgets/Protocol/index.vue"))
  },
  {
    title: "expertiseConclusions",
    value: 3,
    component: defineAsyncComponent(() => import("./widgets/expertiseConclusions/index.vue"))
  }
  // {
  //   title: "marketingResearchProducts",
  //   value: 2,
  //   component: defineAsyncComponent(() => import("./widgets/marketingResearchProducts/index.vue"))
  // }
];

const getTitle = (item: ISelectList) => `${item.orderCode} - ${item.text}`;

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
    if((data.value.protocolDate || data.value.protocolName) && (data.value.files.length == 0)){
      notify({
        type: "warn",
        title: "Warning",
        text: t('notSelectedFile')
      });
      return;
    }
    store.saveData({
      err(e) {
        setError(e);
      },
      cb() {
        router.back();
      }
    });
  }
};


const setField = (value: ISelectList, key: string) => {
  if (value.value) {
    data.value[key + "Id"] = value.value;
    data.value[key] = value.text;
  }
};

const measureTypeFunc = (id: number) => {
  data.value.measureType = measureTypeList.value.find((e: any) => e.value == id)?.text;
};
const isView = computed(() => {
  return !!route.query.view;
});
// const expenseFormFunc = (id: number) => {
//   data.value.expenseForm = expenseFormList.value.find((e) => e.value == id)?.text;
// };
// const responsiblePersonFunc = (id: number) => {
//   data.value.responsiblePerson = responsiblePersonList.value.find((e) => e.value == id)?.text;
// };

const setMeasureType = () => {
  AdmManualService.MeasureSelectList().then((res) => {
    measureTypeList.value = res.data;
  });
};
onMounted(() => {
  const id = +route.params.id;
  store.setData({
    id,
    err(e) {
      setError(e);
    },
    cb() {
      store.setpurchaseType();
      store.setsourceType();
      store.setproductClassifier();
      store.setenkt();
      setMeasureType();
    }
  });
});
onUnmounted(() => {
  store.$reset(); 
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
            <!-- <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('marketingTitle')" required :disabled="isView" v-model="data.title"></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('marketingDocOn')" disabled required v-model="data.docOn"></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('marketingDocNumber')" disabled v-model="data.docNumber" required></form-input>
            </v-col> -->
            <v-col cols="12" lg="4" md="6" class="py-0">
              <FormSelectModal
                v-model="data.projectProductItemId"
                :label="$t('ProjectProductItem')"
                :placeholder="$t('ProjectProductItem')"
                :disabled="isView"
                v-model:model-title="data.projectProductItem"
                @update:data="(e: any) => {
                data.projectProductItem = e.title;
              }
                "
                :component="projectProduct"
                required
                persistent
                width="1400"
              />
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-select :disabled="isView" v-model="data.purchaseTypeId" :label="$t('purchaseType')" :list="purchaseTypeList" required />
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-select
                :disabled="isView"
                v-model="data.enktId"
                :label="$t('enkt')"
                :list="enktList"
                required
                :item-title="getTitle"
                returnObject
                @update:model-value="(val:ISelectList) => setField(val, 'enkt')"
              />
            </v-col>
            <!-- <v-col cols="12" md="6" class="py-0">
              <form-input :label="$t('technicalParameters')" required :disabled="isView"
                v-model="data.technicalParameters"></form-input>
            </v-col> -->

            <v-col cols="12" md="6" lg="3" class="py-0">
              <form-currency :decimals="2" canAddZero required v-model:value="data.quantity"
                @on-change="data.totalAmount = (data.quantity || 0) * (data.unitPrice || 0)"
                :label="$t('quantity')"></form-currency>
            </v-col>

            <v-col cols="12" md="6" lg="3" class="py-0">
              <form-currency :decimals="2" canAddZero v-model:value="data.unitPrice"
                @on-change="data.totalAmount = (data.quantity || 0) * (data.unitPrice || 0)"
                :label="$t('unitPrice')"></form-currency>
            </v-col>

            <v-col cols="12" md="6" class="py-0">
              <v-label class="mb-2 font-weight-medium">
                {{ $t("totalAmount") }}
              </v-label>

                <div style="width: 100%;height: 44px;border: 1px solid; border-radius: 8px; padding: 10px; box-sizing: border-box; display: flex; align-items: center;font-size: 14px;">
                  {{ parseNumber(data.totalAmount)  }}

                </div>
            </v-col>
            <v-col cols="12" md="6" class="py-0 pt-3">
              <form-select :disabled="isView" v-model="data.measureTypeId" :label="$t('measureType')"
                :list="measureTypeList" required @update:model-value="measureTypeFunc" />
            </v-col>
            <v-col cols="12" class="py-0">
              <form-input :label="$t('details')" :disabled="isView" type="textarea" v-model="data.details"></form-input>
            </v-col>
          </v-row>
        </UiParentCard>

        <UiParentCard class="my-4">
          <v-tabs v-model="tab">
            <v-tab color="info" v-for="tab in tabs" :value="tab.value">
              {{ $t(tab.title) }}
            </v-tab>
          </v-tabs>
        </UiParentCard>

        <v-window v-model="tab">
          <v-window-item v-for="t in tabs" :value="t.value">
            <component :is="t.component" :data="data" />
          </v-window-item>
        </v-window>

        <v-row class="mt-4 px-3">
          <v-btn color="error" @click="router.back()" variant="flat" :text="$t('Back')" />
          <v-spacer />
          <v-btn v-if="!isView" color="success" :loading="saveLoading" variant="flat" type="submit" :text="$t('Save')" />
        </v-row>
      </v-form>
    </template>
  </div>
</template>
