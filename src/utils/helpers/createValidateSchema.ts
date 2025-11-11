import { ref } from "vue";

export const createValidateSchema = () => {
  const requiredValue = ref({});

  const listener = (data: any, values: string[]) => {
    requiredValue.value = {};
    let value = {};
    for (const name in data) {
      if (values.includes(name)) {
        value = {
          ...value,
          [name](val: any) {
            if (val) {
              if (val.length === 0) {
                return "fieldNotEmpty";
              }
              return true;
            }
            return "fieldNotEmpty";
          }
        };
      }
    }
    requiredValue.value = {
      ...value
    };
  };

  return {
    listener,
    requiredValue
  };
};
