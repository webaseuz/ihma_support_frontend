<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  filter: any;
}>();

const firstNumber = computed(() => {
  if (props.filter) {
    return (props.filter.page - 1) * props.filter.pageSize + 1;
  }
  return 0;
});

const lastNumber = computed(() => {
  if (props.filter) {
    if (props.filter.totalRows < props.filter.pageSize) {
      return props.filter.totalRows;
    } else {
      if (props.filter.page * props.filter.pageSize > props.filter.totalRows) {
        return props.filter.totalRows;
      } else {
        return props.filter.page * props.filter.pageSize;
      }
    }
  }
  return 0;
});
</script>
<template>
  <v-row class="mt-1" v-if="props.filter">
    <v-col cols="12" lg="6" class="d-flex" style="align-items: center">
      <div class="mr-2">
        <v-select
          density="compact"
          class="mt-4"
          v-model="filter.pageSize"
          @update:modelValue="(filter.page = 1), $emit('getData')"
          :items="[10, 20, 50, 100, 200, 500]"
          variant="solo-filled"
        />
      </div>
      <div>
        <v-label class="text-grey200">
          {{
            $t("RecordsFrom", {
              current: firstNumber,
              pageSize: lastNumber,
              count: filter.totalRows
            })
          }}
        </v-label>
      </div>
    </v-col>
    <v-col cols="12" lg="6" class="text-right">
      <v-pagination
        @click="$emit('getData')"
        rounded="circle"
        class="my-custom-pagination"
        v-model="filter.page"
        :length="Math.ceil(filter.totalRows / filter.pageSize)"
        :total-visible="4"
      ></v-pagination>
    </v-col>
  </v-row>
</template>
