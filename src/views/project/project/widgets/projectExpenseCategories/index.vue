<script lang="ts" setup>
import UiParentCard from "@/components/UiParentCard.vue";
import { IFields } from "@/models/basic";
import { useProject } from "../../store";
import { ref, computed } from "vue";
import { storeToRefs } from "pinia";
import { SubmitEventPromise } from "vuetify";
import { PlusIcon, PencilIcon } from "vue-tabler-icons";
import { useRoute } from "vue-router";
import { notify } from "@kyvg/vue3-notification";
import { useI18n } from "vue-i18n";
const { t } = useI18n();
const route = useRoute();
const store = useProject();
const { data, expenseCategoryList } = storeToRefs(store);
const isView = computed(() => {
  return !!route.query.view;
});
const editIndex = ref<number>(-1);
const fields = ref<IFields[]>([
  { key: "id", label: "id", sort: false },
  { key: "expenseCategoryId", label: "expenseCategoryId", sort: false },
  { key: "action", label: "action", sort: false }
]);
const projectExpenseCategoriesObj = ref<any>(null);
const actions: any = {
  isDelete: !!route.query.view ? false : true,
  isEdit: !!route.query.view ? false : true
};

const tabRowDefault = {
  id: 0 as number,
  expenseCategoryId: "" as string
};
const tabRow = ref<any>({});
tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));

const deleteRow = (index: number) => {
  if (!data.value.projectExpenseCategories) return;
  data.value.projectExpenseCategories.splice(index, 1);
};

const editRow = (item: any) => {
  if (!data.value.projectExpenseCategories) return;
  editIndex.value = data.value.projectExpenseCategories.indexOf(item);
  tabRow.value = JSON.parse(JSON.stringify(item));
};

const addRow = async (submit: SubmitEventPromise) => {
  const { valid } = await submit;
  if (valid) {
    if (editIndex.value > -1) {
      data.value.projectExpenseCategories[editIndex.value] = tabRow.value;
    } else {
      if (data.value.projectExpenseCategories.some((item: any) => item.expenseCategoryId === tabRow.value.expenseCategoryId)) {
        notify({
          type: "warn",
          text: t("warningExpenseCategory")
        });
        return;
      }
      data.value.projectExpenseCategories.push(tabRow.value);
    }
    tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));
    projectExpenseCategoriesObj.value = null;
    editIndex.value = -1;
  }
};
const clearTabRow = () => {
  tabRow.value = structuredClone(tabRowDefault);
};
</script>

<template>
  <div>
    <UiParentCard class="mt-4">
      <v-row class="align-center mt-4" v-if="data.projectExpenseCategory">
        <v-col cols="12" class="py-0">
          <form-select
            class="mr-2"
            v-model="data.projectExpenseCategory.expenseCategoryId"
            :label="$t('expenseCategory')"
            :list="expenseCategoryList"
            required
          />
        </v-col>
      </v-row>
      <!-- 
      <FormTabRow
        class="mb-4"
        :fields="fields"
        :items="data.projectExpenseCategories"
        v-model:editIndex="editIndex"
        @deleteTabRow="deleteRow"
        @editTabRow="editRow"
        @clearTabRow="clearTabRow"
        :actions="actions"
      >
        <v-form
          v-if="!isView && ((data.projectExpenseCategories.length && editIndex != -1) || !data.projectExpenseCategories.length)"
          @submit.prevent="addRow"
          class="mb-4"
        >
          <v-row class="align-center mt-4">
            <v-col cols="12" md="6" class="py-0">
              <form-select class="mr-2" v-model="tabRow.expenseCategoryId" :label="$t('expenseCategory')" :list="expenseCategoryList" required />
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

        <template #expenseCategoryId="{ item }">
          <th>
            <form-select class="mt-2" v-model="item.expenseCategoryId" label="" :list="expenseCategoryList" required disabled />
          </th>
        </template>
      </FormTabRow> -->
    </UiParentCard>
  </div>
</template>
