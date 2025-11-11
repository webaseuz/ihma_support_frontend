<script setup lang="ts">
import { useManualStore } from "@/app/config/store/Manual";
import UiParentCard from "@/components/UiParentCard.vue";
import { useProject } from "./store";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
// import CustomFileAttach from "@/components/customFileAttach.vue";
import { onMounted, onUnmounted, ref, defineAsyncComponent, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { SubmitEventPromise } from "vuetify";
import { storeToRefs } from "pinia";
import FormSelectModal from "@/components/form/FormSelectModal.vue";
import OrganizationList from "./widgets/OrganizationList.vue";
import ProjectBaseDocList from "@/views/document/ProjectBaseDoc/index.vue";
import ErpAdmManualService from "@/services/others/erpadmmanual.service";
import { AxiosError } from "axios";
import { notify } from "@kyvg/vue3-notification";
// import { useFormatter } from "@/utils/helpers/formatter";
// const { handleDate } = useFormatter();
const store = useProject();
const { data, loading, saveLoading, expenseFormList, responsiblePersonList, responsiblePersonList_2 } = storeToRefs(store);
const route = useRoute();
const manualStore = useManualStore();
manualStore.setStateSelectList();
const router = useRouter();
const { setError } = useErrorToast();
const tab = ref<0 | 1>(0);
const tabs = [
  {
    title: "projectExpenseCategories",
    value: 1,
    component: defineAsyncComponent(() => import("./widgets/projectExpenseCategories/index.vue"))
  },
  {
    title: "projectReceivers",
    value: 2,
    component: defineAsyncComponent(() => import("./widgets/projectReceivers/index.vue"))
  },
  {
    title: "projectAdditionalMembers",
    value: 3,
    component: defineAsyncComponent(() => import("./widgets/projectAdditionalMembers/index.vue"))
  }
];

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
  if (!data.value.projectExpenseCategory?.expenseCategoryId) {
    notify({
      type: "warn",
      text: "warningExpenseCategory"
    });
  }
  if(data.value.projectReceivers.length === 0) {
    notify({
      type: "warn",
      text: "warningReceiver"
    });
  }
  if (valid) {
    store.saveData({
      err(e) {
        setError(e);
      },
      cb() {
        router.push({ name: "Project" });
      }
    });
  }
};

onMounted(async () => {
  const id = +route.params.id;
  await store.setData({
    id,
    err(e) {
      setError(e);
    },
    cb() {
      store.setDecreeType();
      store.setExpenseCategory();
      store.setResponsiblePerson();
      store.setExpenseForm();
    }
  });
  if (data.value.organizationInn) {
    await getOrgSettlementAccount();
  }
});

onUnmounted(() => {
  store.$reset();
});

const isView = computed(() => {
  return !!route.query.view;
});
const expenseFormFunc = (id: number) => {
  data.value.expenseForm = expenseFormList.value.find((e) => e.value == id)?.text;
};
const responsiblePersonFunc = (id: number) => {
  data.value.responsiblePerson = responsiblePersonList.value.find((e) => e.value == id)?.text;
  responsiblePersonList_2.value = [];
  responsiblePersonList.value.forEach((e: any) => {
    if (e.value != id) {
      responsiblePersonList_2.value.push(e);
    }
  });
};
const rowClick = () => {
  router.push({
    name: `ProjectMenu`,
    params: { id: data.value.id },
    query: { table: 1, projectName: data.value.title }
  });
};

const updateOrganization = (e: any) => {
  data.value.organizationInn = e.inn;
  data.value.organizationId = e.id;
  data.value.organization = e.fullName;
  getOrgSettlementAccount();
};

const getOrgSettlementAccountList = ref<any[]>([]);
const getOrgSettlementAccount = async () => {
  try {
    const res = await ErpAdmManualService.OrganizationSettlementAccountSelectList(data.value.organizationInn);
    getOrgSettlementAccountList.value = res.data;
  } catch (e: unknown) {
    if (e instanceof AxiosError) {
      setError(e);
    }
  }
};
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
            <v-col cols="12" class="py-0 mt-2">
              <FormSelectModal
                v-model="data.projectBaseDocId"
                v-model:model-title="data.decreeName"
                @update:data="
                  (e) => {
                    data.projectBaseDocId = e.id;
                    data.decreeName = e.decreeName;
                  }
                "
                :label="$t('ProjectBaseDoc')"
                :placeholder="$t('ProjectBaseDoc')"
                :component="ProjectBaseDocList"
                required
                min-width="80%"
              />
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('title')" required :disabled="isView" v-model="data.title"></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('docOn')" disabled required v-model="data.docOn"></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('docNumber')" disabled v-model="data.docNumber" required></form-input>
            </v-col>
            <v-col v-if="route.params.id != '0'" cols="12" lg="4" md="6" class="py-0">
              <form-input :label="$t('code')" disabled v-model="data.code"></form-input>
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-picker v-model="data.expireOn" :disabled="isView" :label="$t('expireOn')" clearable />
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-select
                :disabled="isView"
                v-model="data.expenseFormId"
                :label="$t('expenseForm')"
                :list="expenseFormList"
                required
                @update:model-value="expenseFormFunc"
              />
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <form-select
                :disabled="isView"
                class="mr-2"
                v-model="data.responsiblePersonId"
                :label="$t('responsiblePerson')"
                :list="responsiblePersonList"
                itemTitle="responsiblePerson"
                @update:model-value="responsiblePersonFunc"
                required
              />
            </v-col>
            <v-col cols="12" lg="4" md="6" class="py-0">
              <!-- <form-input :label="$t('budgetAmount')" type="number" v-model="data.budgetAmount"></form-input> -->
              <form-currency v-model:value="data.budgetAmount" :label="$t('budgetAmount')"></form-currency>
            </v-col>
            <v-col cols="12" class="py-0 mt-2">
              <form-input :label="$t('details')" :disabled="isView" type="textarea" v-model="data.details"></form-input>
            </v-col>
            <v-col cols="12" class="py-0 mt-2">
              <FormSelectModal
                v-model="data.organizationId"
                v-model:model-title="data.organization"
                @update:data="
                  (e) => {
                    updateOrganization(e);
                    data.organizationSettlementAccountId = 0;
                  }
                "
                :label="$t('organization')"
                :placeholder="$t('organization')"
                :component="OrganizationList"
                required
                min-width="80%"
              />
            </v-col>
            <v-col cols="12" class="py-0 mt-2">
              <form-select
                v-model="data.organizationSettlementAccountId"
                :list="getOrgSettlementAccountList"
                :label="$t('orgSettlementAccountCode')"
                clearable
                item-value="value"
                item-title="code"
              />
            </v-col>

            <!-- <v-col cols="12" class="py-0">
              <v-card elevation="0">
                <h4 class="my-4">{{ $t("UploadFile") }}</h4>
                <custom-file-attach
                  :isView="isView"
                  required
                  disabled
                  v-model="data.files"
                  :filter="{ tableId: data.tableId || 2563, docOn: handleDate(new Date()) }"
                >
                </custom-file-attach>
              </v-card>
            </v-col> -->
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
          <v-btn color="info" @click="rowClick" v-if="data.canCreateChild" variant="flat" :text="$t('toContinue')" />
        </v-row>
      </v-form>
    </template>
  </div>
</template>
