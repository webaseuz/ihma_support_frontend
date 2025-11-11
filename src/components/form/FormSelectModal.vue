<script lang="ts" setup>
import { type Component, ref, computed, toRefs } from "vue";
import { useI18n } from "vue-i18n";
import { DotsIcon } from "vue-tabler-icons";

interface IProps {
  component: Component;
  modelValue: number | null;
  modelTitle: string | null;
  label: string;
  required: boolean;
  minWidth?: string | number;
  persistent?: boolean;
  width?: string | number;
  disabled?: boolean;
  placeholder?: string;
}

const { t } = useI18n();
const props = withDefaults(defineProps<IProps>(), {
  minWidth: 700,
  width: "auto"
});

const { disabled } = toRefs(props);

defineOptions({ inheritAttrs: false });

const emit = defineEmits(["update:modelTitle", "update:data", "update:modelValue"]);

const dialog = ref<boolean>(false);

const rules = computed(() => (props.required ? [(_v: string) => !!props.modelValue || t("fieldNotEmpty")] : undefined));

const rowDblClick = (e: any) => {
  emit("update:data", e);
  emit("update:modelValue", e.id);
  dialog.value = false;
};
</script>

<template>
  <v-dialog :min-width="minWidth" :persistent="persistent" v-model="dialog" :width="width">
    <template v-slot:activator="{ props }">
      <v-label v-if="label" class="mb-2 font-weight-medium">
        {{ label }}
        <span v-if="required" style="color: red">*</span>
      </v-label>
      <v-text-field
        :disabled="disabled"
        :rules="rules"
        :value="modelValue ? modelTitle : null"
        readonly
        validate-on="submit"
        :placeholder="placeholder"
      >
        <template #append-inner>
          <v-btn :icon="DotsIcon" color="primary" variant="plain" v-bind="props"></v-btn>
        </template>
      </v-text-field>
    </template>

    <template v-slot:default="{}">
      <v-card>
        <v-toolbar dark>
          <v-toolbar-title>{{ label }}</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon dark @click="dialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text>
          <Suspense>
            <template #default>
              <component :is="component" @rowDblClick="rowDblClick" v-bind="$attrs" />
            </template>

            <template #fallback>
              <div class="d-flex justify-center align-center" style="min-height: 300px">
                <v-progress-circular color="primary" indeterminate :size="66"></v-progress-circular>
              </div>
            </template>
          </Suspense>
        </v-card-text>
      </v-card>
    </template>
  </v-dialog>
</template>

<style scoped>
:deep(.v-field.v-field--appended) {
  padding-inline-end: 0;
}

:deep(tr) {
  cursor: pointer;
}
</style>
