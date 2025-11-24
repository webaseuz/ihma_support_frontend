<template>
  <v-dialog v-model="showDialog" max-width="600">
    <v-card class="pt-3">
      <v-card-title> {{ $t("Tanlangan matnni yuborish") }} </v-card-title>

      <v-card-text>
        <div class="mb-4">
          <strong>{{ $t("Link") }}:</strong>
          <a :href="currentUrl" style="text-decoration: underline; color: blue" target="_blank">
            {{ currentUrl }}
          </a>
        </div>

        <div class="mb-4">
          <strong>{{ $t("Tanlangan matn") }}:</strong> {{ selectedText }}
        </div>

        <v-text-field :label="$t('Izoh')" v-model="description" outlined></v-text-field>
      </v-card-text>

      <v-card-actions>
        <v-btn color="error" variant="flat" @click="closeDialog">
          {{ $t("Bekor qilish") }}
        </v-btn>
        <v-btn color="success" variant="flat" :loading="loading" @click="sendData">
          {{ $t("Yuborish") }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
// import TextAppErrorService from "@/services/info/textapperror.service.ts";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { notify } from "@kyvg/vue3-notification";

const { setError } = useErrorToast();

const showDialog = ref<boolean>(false);
const selectedText = ref<string>("");
const description = ref<string>("");
const currentUrl = ref<string>("");
const loading = ref<boolean>(false);

function handleKeyDown(event: KeyboardEvent): void {
  if (event.ctrlKey && event.key === "Enter") {
    event.preventDefault();
    const text = window.getSelection()?.toString().trim();
    if (!text) {
      console.log("Hech narsa tanlanmadi.");
      return;
    }

    selectedText.value = text;
    currentUrl.value = window.location.href;
    description.value = "";
    showDialog.value = true;
  }
}

onMounted(() => {
  document.addEventListener("keydown", handleKeyDown);
});

onUnmounted(() => {
  document.removeEventListener("keydown", handleKeyDown);
});

function closeDialog(): void {
  showDialog.value = false;
}

async function sendData() {
  loading.value = true;
  // await TextAppErrorService.Create({
  //   errorMessage: selectedText.value,
  //   errorUrl: currentUrl.value,
  //   additionalInfo: description.value
  // })
  //   .then((response: any) => {
  //     notify({
  //       type: "success",
  //       title: "Muvaffaqiyatli",
  //       text: "Xatolik muvaffaqiyatli yuborildi."
  //     });
  //   })
  //   .catch((error: any) => {
  //     setError(error);
  //   })
  //   .finally(() => {
  //     loading.value = false;
  //     showDialog.value = false;
  //   });
}
</script>

<style scoped>
.mb-2 {
  margin-bottom: 0.75rem;
}
</style>
