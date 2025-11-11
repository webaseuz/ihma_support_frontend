<script setup lang="ts">
import { useGlobal } from "@/composables/useGlobal";
import { IFileConfig, IFileConfigUpdate } from "@/models/basic";
import DocumentFileService from "@/services/others/documentfile.service";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { notify } from "@kyvg/vue3-notification";
import { AxiosError } from "axios";
import { computed, ref, toRefs, watch } from "vue";
import { useI18n } from "vue-i18n";
// import { VInput } from "vuetify/lib/components/index.mjs";
import { VInput } from "vuetify/components";

interface IProps {
  required?: boolean;
  rules?: any[];
  showSize?: boolean;
  label?: string;
  placeholder?: string;
  fileName?: string;
  size?: string;
  columnName?: string;
  tableId: number;
  files: any[];
  id?: string;
  config: IFileConfig;
  hide?: boolean;
  canDelete?: boolean;
  multiple?: boolean;
  isView?: boolean;
  isAny?: boolean;
  isAnyColumns?: any[];
  service?: any;
  documentId?: number;
}

const props = withDefaults(defineProps<IProps>(), {
  modelValue: null,
  label: "",
  showSize: true,
  canDelete: true,
  fileName: "fileName",
  id: "pic1",
  service: DocumentFileService
});

const emits = defineEmits(["downloadFile", "updateFile", "deleteFile", "update:files", "update:required"]);

const { label, required, files, columnName, multiple, rules, config, isAny, isAnyColumns, service } = toRefs(props);

const { forceFileDownload } = useGlobal();
const { setError } = useErrorToast();

const fileRef = ref<HTMLInputElement | null>(null);
const loading = ref(false);
const customRules = ref<any>([]);
const loadedFiles = ref<any[]>([]);

const { t } = useI18n();

const getFiles = computed({
  get() {
    return files.value;
  },
  set(newValue) {
    emits("updateFile", newValue, props);
  }
});

const normalizedRequire = computed(() => (required.value ? required.value : config.value.isRequired));

const normalizedLabel = computed(() => {
  return (normalizedRequire.value ? t(label.value!) + " <span class='text-error ml-1' > * </span> " : t(label.value!)) as string;
});

const extension = computed(() => {
  let t: string = "";
  if (props.config) {
    t = props.config.tables.map((el) => el.extension).join(",");
  }
  return t;
});

const setRules = () => {
  if (isAny.value) {
    // required.value = true;
    // config.value.isRequired = true;
    emits("update:required", true);
    customRules.value = [
      (v: any) => {
        if (v?.length) return true;
        return t("eachFileMustUpload");
      }
    ];
    return;
  } else {
    if (props.required) {
      if (props.rules && props.rules.length > 0) {
        customRules.value = props.rules;
        return;
      }
      customRules.value = [
        (v: any) => {
          if (v?.length) return true;
          return t("fieldNotEmpty");
        }
      ];
    } else {
      customRules.value = [];
    }
  }
};

const openInput = () => {
  if (fileRef.value) {
    fileRef.value.click();
  }
};

const updateFile = (event: Event, vInputSlot: Partial<typeof VInput>) => {
  const file = (event.target as HTMLInputElement).files || [];
  if (checkFileSize(event)) {
    if (fileRef.value) {
      fileRef.value.value = "";
    }
    return;
  }

  if (checkFileTypeMatch(event)) {
    if (fileRef.value) {
      fileRef.value.value = "";
    }
    return;
  }
  if (file.length) {
    loading.value = true;
    const formData = new FormData();
    const file = (event.target as HTMLInputElement).files || [];
    formData.append("files", file[0]);
    previewFiles(formData, vInputSlot);
  }
};

const previewFiles = async (formData: FormData, vInputSlot: Partial<typeof VInput>) => {
  await service.value
    .UploadFile(props.tableId, formData)
    .then((res: any) => {
      if (res.data) {
        const obj: IFileConfigUpdate = {
          id: res.data[0].fileId,
          fileName: res.data[0].fileName,
          columnName: columnName.value || "",
          fileConfigId: config.value.id || 0
        };
        getFiles.value.push(obj);
        loadedFiles.value.push(obj);

        if (isAny.value) {
          const columns = getFiles.value.map((el) => el.columnName);

          const hasAnyColumn = isAnyColumns.value?.some((col) => columns.includes(col));
          if (hasAnyColumn) {
            // config.value.isRequired = false;
            // required.value = false;
            // emits("update:required", false);
            // if (vInputSlot) {
            //   vInputSlot.resetValidation();
            // }
          }
        }

        if (vInputSlot) {
          vInputSlot.validate();
        }
      }
    })
    .catch((e: AxiosError<any>) => {
      setError(e);
    })
    .finally(() => {
      loading.value = false;
    });
};

const checkFileTypeMatch = (event: Event) => {
  const files = (event.target as HTMLInputElement).files;
  let types = [...props.config.tables];
  // @ts-ignore
  const isFileTypeMatch = types.some((item) => item?.fileType === files[0]?.type);
  // if (!isFileTypeMatch) {
  //   notify({
  //     text: t("typeNotMatched"),
  //     type: "warn"
  //   });

  //   if (fileRef.value) {
  //     fileRef.value.value = "";
  //   }

  //   return;
  // }

  return false;
};

const checkFileSize = (event: Event) => {
  const limitedSize = (event.target as HTMLInputElement).size;
  const files = (event.target as HTMLInputElement).files;

  if (files && limitedSize) {
    // if (files[0].size > limitedSize) {
    //   notify({
    //     text: t("brokenLimitedSize", {
    //       size: (limitedSize / 1024 / 1024).toFixed(2)
    //     }),
    //     type: "warn"
    //   });
    //   if (fileRef.value) {
    //     fileRef.value.value = "";
    //   }
    //   return;
    // }
  }
  return false;
};

const deleteFile = (event: Event, index: number, vInputSlot: Partial<typeof VInput>) => {
  event.stopImmediatePropagation();
  const d = getFiles.value.slice(0, index);
  loadedFiles.value = loadedFiles.value.slice(0, index);
  emits("update:files", d);

  if (vInputSlot) {
    vInputSlot.isValid = false;
  }

  if (vInputSlot) {
    vInputSlot.validate();
  }

  if (fileRef.value) {
    fileRef.value.value = "";
  }
};

const downloadFile = (file: any) => {
  if (file) {
    service.value?.DownloadFile(file.id, props.tableId, props.documentId).then((res: any) => {
      forceFileDownload(res, file.fileName);
    });
  }
};

const eachFile = () => {
  return files.value.filter((el) => el?.columnName === columnName.value).length === 0 || multiple.value;
};

const hasFileColumn = () => {
  return files.value.find((el) => el?.columnName == columnName.value);
};

watch(
  () => [required.value, rules.value, files.value],
  () => {
    setRules();
  },
  { immediate: true }
);
</script>

<template>
  <div class="files">
    <v-label for="" class="ml-10 mb-2 font-weight-black" v-html="normalizedLabel"> </v-label>
    <v-input :rules="customRules" v-model:model-value="loadedFiles">
      <template #default="vInputProps">
        <div class="file">
          <div class="prepend">
            <slot name="prepend">
              <v-icon> mdi-file </v-icon>
            </slot>
          </div>
          <div
            class="controls align-center border px-2"
            :class="[
              {
                ['border-success']: vInputProps.isValid.value && required
              }
            ]"
          >
            <div class="field w-100" v-if="!loading">
              <div class="field-field px-2">
                <template v-if="Array.isArray(files)">
                  <template v-for="(file, index) in files" :key="index">
                    <div class="d-flex flex-wrap w-100 align-center chip-container pa-1" v-if="columnName == file.columnName">
                      <slot name="fileName" :file="file" :index="index">
                        <span
                          class="v-chip flex-wrap h-auto px-4 v-chip--link text-primary v-chip--density-default v-chip--size-default v-chip--variant-tonal"
                          @click="downloadFile(file)"
                        >
                          <span class="v-chip__overlay"></span>
                          <span class="v-chip__underlay" v-if="hasFileColumn()"></span>
                          <div class="v-chip__content">
                            <span class="chip-content w-100" v-if="hasFileColumn()">
                              <slot>{{ file[fileName] }}</slot>
                            </span>
                            <slot v-if="canDelete" name="deleteFile" :deleteFile="deleteFile">
                              <button v-if="hasFileColumn()" type="button" class="v-chip__close" @click="deleteFile($event, index, vInputProps)">
                                <i class="mdi-close-circle mdi v-icon notranslate v-theme--ORANGE_THEME v-icon--size-x-small" aria-hidden="true"></i>
                              </button>
                            </slot>
                          </div>
                          <slot name="actions" :file="file" :index="index"></slot>
                        </span>
                      </slot>
                      <slot name="fileSlot" :file="file" :index="index"></slot>
                    </div>
                  </template>
                </template>
              </div>
            </div>
            <div v-if="loading" class="field text-center w-100">
              <v-progress-circular indeterminate size="20" class="mr-2" />
            </div>
            <div class="append" v-if="eachFile() && !isView">
              <v-btn @click="openInput" color="info" variant="tonal" class="text-none">
                {{ t("selectFile") }}
              </v-btn>
            </div>
          </div>
          <input
            class="input"
            :size="config.maxSize"
            :accept="extension"
            type="file"
            :id="String(vInputProps.id)"
            ref="fileRef"
            @change="updateFile($event, vInputProps)"
          />
        </div>
      </template>
    </v-input>
  </div>
</template>

<style lang="scss" scoped>
.v-field__outline {
  border: none !important;
}
.input {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
.files {
  padding: 4px;
}

.file {
  display: grid;
  grid-template-areas: "prepend control append";
  grid-template-columns: max-content minmax(0, 1fr) max-content;
  grid-template-rows: auto auto;

  align-items: center;
  width: 100%;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.5;

  .prepend {
    grid-area: prepend;
    margin-inline-end: 16px;
  }
  .controls {
    display: flex;
    flex-wrap: wrap;
    border-radius: 0.4375rem;
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
    width: 100%;
    min-height: 40px;

    .field {
      position: relative;
      flex: 1 0;
    }
  }

  .append {
    grid-area: append;
  }
}
</style>
