<template>
  <div>
    <form-input :label="label" :disabled="disabled" type="text" v-model="displayValue" 
      @update:focused="(event : any) => onFocus(event)" :required="required" :clearable="false" @input="onType($event)"
      :can-add-zero="canAddZero" :rules="rules" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
const props = defineProps<{
  value: number | string;
  decimals: any;
  label?: string;
  disabled?: boolean;
  required?: boolean;
  max?: any;
  canAddZero?: boolean;
  rules?: any
}>();

const regExp = /[^0-9*]/g;

// function changeInput() {
//   if (props.max) {
//     if (props.max < Number(displayValue.value)) {
//       displayValue.value = displayValue.value.slice(0, -1);
//     }
//   }
// }

const isInputActive = ref<boolean>(false);
const emit = defineEmits<{
  (e: "update:value", value: number): void;
  (e: "onChange"): void;
}>();

// const onlyNumber = (value: string) => {
//   const newValue = value.replace(/[^.0-9a-z]/gi, "");
//   emit("update:value", +newValue);
// };

const convertModel = (newVal: string | number) => {
  let newValue = parseFloat(
    String(newVal)
      .replace(",", ".")
      .replace(/[^0-9]/gi, "")
  ) as any;
  if (isNaN(newValue)) {
    newValue = newVal;
  }
  return newValue;
};

const decimalToRussianF = (value: string, fraction: any) => {
  return new Intl.NumberFormat("ru-RU", { maximumFractionDigits: fraction, minimumFractionDigits: fraction }).format(+String(value));
};

const displayValue = computed({
  get() {
    if(typeof props.value == 'number'){
      return decimalToRussianF(String(String(props.value).replace(regExp, "")), 0)
    }
    else{
      return props.value;
    }
  },
  set(newValue) {
    emit("update:value", convertModel(newValue));
  }
});

const onType = (event: Event) => {
  const target = event.target as HTMLInputElement;

  if (target) {
    if (target.value) {
      target.value = decimalToRussianF(String(target.value.replace(regExp, "")), 0);
      if (props.max && +String(convertModel(target.value)) > +String(props.max)) {
        target.value = decimalToRussianF(String(String(props.max).replace(regExp, "")), 0);
      }
      emit("onChange");
    }
  }
};

const onFocus = (event: Boolean) => {
  if (event) {
    isInputActive.value = true
  }
  else{
    isInputActive.value = false
  }
}

const clearModel = () => {
  displayValue.value = "";
};

watch(
  () => props.max,
  () => {
    clearModel();
  }
);


</script>
