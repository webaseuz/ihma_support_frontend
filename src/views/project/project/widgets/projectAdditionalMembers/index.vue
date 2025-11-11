<script lang="ts" setup>
import UiParentCard from "@/components/UiParentCard.vue";
import { IFields } from "@/models/basic";
import { useProject } from "../../store";
import { ref, computed, watch } from "vue";
import { storeToRefs } from "pinia";
import { SubmitEventPromise } from "vuetify";
import { PlusIcon, PencilIcon } from "vue-tabler-icons";
import { useRoute } from "vue-router";
import { notify } from "@kyvg/vue3-notification";
import { useI18n } from "vue-i18n";
const { t } = useI18n();
const route = useRoute();
const store = useProject();
const { data, responsiblePersonList_2 } = storeToRefs(store);
const editIndex = ref<number>(-1);
const fields = ref<IFields[]>([
  { key: "id", label: "id", sort: false },
  { key: "responsiblePersonId", label: "responsiblePersonId", sort: false },
  { key: "action", label: "action", sort: false }
]);
const projectAdditionalMembersObj = ref<any>(null);
const isView = computed(() => {
  return !!route.query.view;
});
const actions: any = {
  isDelete: !!route.query.view ? false : true,
  isEdit: !!route.query.view ? false : true
};

const tabRowDefault = {
  id: 0 as number,
  responsiblePersonId: "" as string
};
const tabRow = ref<any>({});
tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));

const deleteRow = (index: number) => {
  if (!data.value.projectAdditionalMembers) return;
  data.value.projectAdditionalMembers.splice(index, 1);
};

const editRow = (item: any) => {
  if (!data.value.projectAdditionalMembers) return;
  editIndex.value = data.value.projectAdditionalMembers.indexOf(item);
  tabRow.value = JSON.parse(JSON.stringify(item));
};

const addRow = async (submit: SubmitEventPromise) => {
  const { valid } = await submit;
  if (valid) {
    if (editIndex.value > -1) {
      data.value.projectAdditionalMembers[editIndex.value] = tabRow.value;
    } else {
      if (data.value.projectAdditionalMembers.some((item: any) => item.responsiblePersonId === tabRow.value.responsiblePersonId)) {
        notify({
          type: "warn",
          text: t("warningresponsiblePerson")
        });
        return;
      }
      data.value.projectAdditionalMembers.push(tabRow.value);
    }
    tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));
    projectAdditionalMembersObj.value = null;
    editIndex.value = -1;
  }
};
const clearTabRow = () => {
  tabRow.value = structuredClone(tabRowDefault);
};
watch(responsiblePersonList_2, () => {
  tabRow.value = JSON.parse(JSON.stringify(tabRowDefault));
});
</script>

<template>
  <div>
    <UiParentCard class="mt-4" :title="$t('projectAdditionalMembers')">
      <FormTabRow
        class="mb-4"
        :fields="fields"
        :items="data.projectAdditionalMembers"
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
                v-model="tabRow.responsiblePersonId"
                :label="$t('responsiblePerson')"
                :list="responsiblePersonList_2"
                itemTitle="responsiblePerson"
                :disabled="!data.responsiblePersonId"
                required
              />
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

        <template #responsiblePersonId="{ item }">
          <th>
            <form-select
              class="mt-2"
              itemTitle="responsiblePerson"
              v-model="item.responsiblePersonId"
              label=""
              :list="responsiblePersonList_2"
              disabled
            />
          </th>
        </template>
      </FormTabRow>
    </UiParentCard>
  </div>
</template>
