<script lang="ts" setup>
import { ref } from "vue";
import { useGlobal } from "@/composables/useGlobal";
import { useNotification } from "@kyvg/vue3-notification";
import i18n from "@/app/config/i18n";
import { PaperclipIcon } from "vue-tabler-icons";
const { forceFileDownload } = useGlobal();
const notify = useNotification();
interface IConfig {
  columnName: string;
  fullName: string;
  id: number;
  isMultiple: boolean;
  isRequired: boolean;
  maxSize: number;
  shortName: string;
  tables: (string | number)[];
}
interface IProps {
  files: any[];
  service: any;
  config: IConfig;
  isView?: boolean;
}
const props = defineProps<IProps>();
// const getFiles = computed(() => {
//     return props.files || []
// })
const getFiles = ref<any[]>([]);
getFiles.value = JSON.parse(JSON.stringify(props.files));
const accept = ref<string>("");
if (props.config) {
  accept.value = props.config.tables.map((item: any) => item.extension).join(",");
}

const emits = defineEmits<{
  (e: "setFile", value: any): void;
}>();
const updateFile = (event: Event) => {
  const formData = new FormData();
  const file = (event.target as HTMLInputElement).files || [];
  if (props.config && props.config.maxSize < file[0].size) {
    notify.notify({
      text: i18n.global.t("largerThanMaxSize"),
      type: "warn"
    });
  } else {
    formData.append("files", file[0]);
    previewFiles(formData);
  }
};
const previewFiles = async (formData: FormData) => {
  await props.service.UploadFile(formData).then((res: any) => {
    getFiles.value.push({
      id: res.data[0].fileId,
      fileName: res.data[0].fileName,
      columnName: props.config.columnName,
      fileConfigId: props.config.id
    });
    emits("setFile", getFiles.value);
  });
};

const deleteFile = (fileIndex: any) => {
  getFiles.value = [];
};
const downLoadFile = (file: any) => {
  if (file) {
    props.service.DownloadFile(file.id).then((res: any) => {
      forceFileDownload(res, file.fileName);
    });
  }
};
</script>
<template>
  <div>
    <v-row class="px-2">
      <v-col>
        <v-btn color="success" size="large" class="mr-3" v-if="!props.isView">
          <label for="pic1" class="d-flex">
            <PaperclipIcon class="mr-2" />
            <span>
              {{ $t("file") }}
              <span v-if="props.config && props.config.isRequired" style="color: red">*</span>
            </span>
            <input :accept="accept" type="file" id="pic1" ref="fileRef" style="display: none" @change="updateFile" />
          </label>
        </v-btn>
        <v-chip
          v-if="getFiles.length > 0"
          class="mt-3"
          v-for="(file, fileIndex) in getFiles"
          @click="downLoadFile(file)"
          @click:close="deleteFile(fileIndex)"
          closable
          color="info"
        >
          {{ file.fileName }}
        </v-chip>
      </v-col>
    </v-row>
  </div>
</template>
