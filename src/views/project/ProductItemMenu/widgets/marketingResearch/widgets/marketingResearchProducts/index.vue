<script lang="ts" setup>
import UiParentCard from "@/components/UiParentCard.vue";
import { IFields } from "@/models/basic";
import { useMarketingResearch } from "../../store";
import { ref, computed } from "vue";
import { storeToRefs } from "pinia";
import { SubmitEventPromise } from "vuetify";
import { PlusIcon, PencilIcon } from "vue-tabler-icons";
import { useRoute } from "vue-router";
const route = useRoute();
const store = useMarketingResearch();
const { data, productClassifierList } = storeToRefs(store);
const editIndex = ref<number>(-1);
const fields = ref<IFields[]>([
  { key: "id", label: "id", sort: false },
  { key: "productClassifier", label: "productClassifier", sort: false },
  { key: "details", label: "details", sort: false },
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
  productClassifier: "" as string,
  productClassifierId: null as number | null
};
const tabRow = ref<any>({});
tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));

const deleteRow = (index: number) => {
  if (!data.value.marketingResearchProducts) return;
  data.value.marketingResearchProducts.splice(index, 1);
};

const editRow = (item: any) => {
  if (!data.value.marketingResearchProducts) return;
  editIndex.value = data.value.marketingResearchProducts.indexOf(item);
  tabRow.value = JSON.parse(JSON.stringify(item));
};

const addRow = async (submit: SubmitEventPromise) => {
  const { valid } = await submit;
  if (valid) {
    if (editIndex.value > -1) {
      data.value.marketingResearchProducts[editIndex.value] = tabRow.value;
    } else {
      data.value.marketingResearchProducts.push(tabRow.value);
    }
    tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));
    editIndex.value = -1;
  }
};
const clearTabRow = () => {
  tabRow.value = structuredClone(tabRowDefault);
};
const productClassifierFunc = (id: number) => {
  tabRow.value.productClassifier = productClassifierList.value.find((e: any) => e.value == id)?.text;
};
</script>

<template>
  <div>
    <UiParentCard class="mt-4" :title="$t('marketingResearchProducts')">
      <FormTabRow
        class="mb-4"
        :fields="fields"
        :items="data.marketingResearchProducts"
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
                v-model="tabRow.productClassifierId"
                :label="$t('productClassifier')"
                :list="productClassifierList"
                @update:model-value="productClassifierFunc"
                required
              />
            </v-col>
            <v-col cols="12" md="6" class="py-0">
              <form-input :label="$t('details')" type="textarea" :disabled="isView" v-model="tabRow.details"></form-input>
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
      </FormTabRow>
    </UiParentCard>
  </div>
</template>
<style scoped>
.hidden-input {
  display: none;
}
</style>
