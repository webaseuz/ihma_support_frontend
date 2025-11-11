<script setup lang="ts">
import { ref, computed, nextTick } from "vue";
import { IFileConfig, IFileConfigUpdate } from "@/models/basic";
import FileConfigService from "@/services/others/fileconfig.service";
import DocumentFileService from "@/services/others/documentfile.service";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { useGlobal } from "@/composables/useGlobal";
const { setError } = useErrorToast();
interface IFilter {
  docOn?: string;
  tableId: number;
  code?: string;
}

const props = withDefaults(
  defineProps<{
    modelValue: IFileConfigUpdate[];
    removedColumnNames?: string[];
    isView?: boolean;
    isVisible?: (columnName: string) => boolean;
    filter: IFilter;
    style?: "drag" | "button";
  }>(),
  { style: "button" }
);
const emit = defineEmits(["update:modelValue"]);

const fileInput = ref<HTMLInputElement | null>(null);
const { forceFileDownload } = useGlobal();
const selectedColumn = ref<string | null>(null);
const fileConfig = ref<IFileConfig[]>([]);
const validFiles = ref<any[]>([...props.modelValue]);
const dragActive = ref(false);
const downloadLoading = ref<boolean>(false);
const downloadId = ref<string>("");

const acceptedFileTypes = computed(() => {
  const config = fileConfig.value.find((c) => c.columnName === selectedColumn.value);
  return config?.tables?.map((item) => item.extension).join(", ") || "";
});

const openFilePicker = (columnName: string) => {
  selectedColumn.value = columnName;
  nextTick(() => fileInput.value?.click());
};

const setFileConfig = async () => {
  const res = await FileConfigService.FileConfig(props.filter);
  if (props.removedColumnNames && props.removedColumnNames.length) {
    (fileConfig.value = res.data.filter((el: IFileConfig) => !props.removedColumnNames?.includes(el.columnName))).sort(
      (a: any, b: any) => a.id - b.id
    );
  } else fileConfig.value = res.data.sort((a: any, b: any) => a.id - b.id);
};

const processFiles = async (files: FileList, columnName: string) => {
  const config = fileConfig.value.find((c) => c.columnName === columnName);
  if (!config) return;

  for (const file of Array.from(files)) {
    if (file.size > config.maxSize) {
      alert(`❌ ${file.name} fayli juda katta! Maksimal hajm: ${(config.maxSize / 1024 / 1024).toFixed(2)}MB`);
      continue;
    }

    const formData = new FormData();
    formData.append("files", file);
    const res = await DocumentFileService.UploadFile(props.filter.tableId, formData);

    const newElement = {
      id: res.data[0].fileId,
      fileName: res.data[0].fileName,
      columnName,
      fileConfigId: config.id,
      fileSize: file.size || res.data[0].fileSize
    };

    if (!config.isMultiple) {
      validFiles.value = validFiles.value.filter((file) => file.columnName !== columnName);
    }
    validFiles.value.push(newElement);
  }
  emit("update:modelValue", validFiles.value);
};

const removeFile = (columnName: string, fileId: string) => {
  validFiles.value = validFiles.value.filter((file) => file.id !== fileId);
  emit("update:modelValue", validFiles.value);
};

const handleDrop = (event: DragEvent, columnName: string) => {
  event.preventDefault();
  dragActive.value = false;
  if (event.dataTransfer?.files) {
    processFiles(event.dataTransfer.files, columnName);
  }
};

const downFile = (item: any) => {
  downloadLoading.value = true;
  downloadId.value = item.id;
  DocumentFileService.DownloadFile(item.id, item.tableId, item.documentId)
    .then((res) => {
      forceFileDownload(res, `${item.fileName}`, `${item.fileExtension}`);
    })
    .catch((err) => {
      setError(err);
    })
    .finally(() => {
      downloadLoading.value = false;
      downloadId.value = "";
    });
};

setFileConfig();
</script>

<template>
  <div v-for="(config, configIndex) in fileConfig" :key="config.id || configIndex">
    <div v-if="!isVisible || isVisible(config.columnName)" class="file-section">
      <div>{{ configIndex + 1 + ". " + config.fullName || $t(config.columnName) }} <b v-if="config.isRequired" style="color: red"> * </b></div>

      <div
        class="upload-container-file"
        :class="{ 'drag-active': dragActive }"
        @click="openFilePicker(config.columnName)"
        @dragover.prevent="dragActive = true"
        @dragleave.prevent="dragActive = false"
        @drop="handleDrop($event, config.columnName)"
        v-if="style === 'drag'"
      >
        <p v-if="!(modelValue && modelValue.some((item) => item.columnName === config.columnName))">📂 Select or drag and drop files</p>
        <ul v-else>
          <li v-for="file in modelValue.filter((item) => item.columnName === config.columnName)" :key="file.id">
            ✅ {{ file.fileName }} ({{ ((file.size || 0) / 1024).toFixed(2) }} KB)
            <span class="cf-btn1" @click.stop="removeFile(config.columnName, file.id)">❌</span>
          </li>
        </ul>
      </div>

      <div v-if="style === 'button'">
        <v-btn v-if="!isView" @click="openFilePicker(config.columnName)" color="success"> <v-icon> mdi-file </v-icon> {{ $t("selectFile") }} </v-btn>

        <v-chip
          v-for="file in modelValue.filter((item) => item.columnName === config.columnName)"
          :key="file.id"
          @click.stop="downFile(file)"
          class="ma-2"
          color="info"
        >
          <span v-if="downloadLoading && downloadId == file.id"><v-progress-circular style="width: 25px" indeterminate></v-progress-circular></span>
          <span v-else>{{ file.fileName }} ({{ ((file.fileSize || 0) / 1024).toFixed(2) }} KB)</span>
          <v-icon v-if="!isView" @click.stop="removeFile(config.columnName, file.id)" class="ml-1">mdi-close-circle-outline</v-icon>
        </v-chip>
      </div>
    </div>
  </div>

  <input
    type="file"
    ref="fileInput"
    class="hidden-input"
    :multiple="selectedColumn ? fileConfig.find((c) => c.columnName === selectedColumn)?.isMultiple : false"
    @change="(event) => processFiles((event.target as HTMLInputElement).files!, selectedColumn!)"
    :accept="acceptedFileTypes"
  />
</template>

<style scoped>
.file-section {
  margin-bottom: 20px;
}
.upload-container-file {
  width: 100%;
  padding: 20px;
  border: 2px dashed #4caf50;
  text-align: center;
  cursor: pointer;
}
.upload-container-file.drag-active {
  background-color: rgba(76, 175, 80, 0.2);
  border-color: #388e3c;
}
.hidden-input {
  display: none;
}
ul {
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  padding: 5px;
  border-radius: 5px;
}
span.cf-btn1 {
  color: white;
  cursor: pointer;
}
</style>
