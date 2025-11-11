<script lang="ts" setup>
import { computed } from "vue";
import { useMarketingResearch } from "../../store";
import { storeToRefs } from "pinia";
import { useRoute } from "vue-router";
import UiParentCard from "@/components/UiParentCard.vue";
import { useFormatter } from "@/utils/helpers/formatter";
import CustomFileAttach from "@/components/customFileAttach.vue";
const { handleDate } = useFormatter();
const route = useRoute();
const isView = computed(() => {
  return !!route.query.view;
});
const store = useMarketingResearch();
const { data } = storeToRefs(store);
</script>

<template>
  <div>
    <UiParentCard :title="$t('marketingResearchProtocol')" class="mb-4">
      <v-row class="ma-0">
        <v-col cols="12" lg="4" md="6" class="py-1">
          <form-picker v-model="data.protocolDate" :disabled="isView" :label="$t('marketingProtocolDate')" clearable />
        </v-col>
        <v-col cols="12" lg="4" md="6" class="py-1">
          <form-input :label="$t('marketingProtocolName')" :disabled="isView" v-model="data.protocolName"></form-input>
        </v-col>

        <v-col cols="12">
          <custom-file-attach
            :isView="isView"
            required
            disabled
            v-model="data.files"
            :filter="{ tableId: data.tableId || 2737, docOn: handleDate(new Date()) }"
          >
          </custom-file-attach>
        </v-col>
      </v-row>
    </UiParentCard>
  </div>
</template>
