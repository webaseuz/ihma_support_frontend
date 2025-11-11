<script setup lang="ts">
import { ref } from "vue";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { AxiosError } from "axios";
import { SubmitEventPromise } from "vuetify";
import { ISelectList } from "@/models/basic";
import ProjectService from "@/services/project/project.service";
import AdmManualService from "@/services/others/admmanual.service";
import { PlusIcon } from "vue-tabler-icons";

interface IProps {
  contractorId: number;
}
const props = defineProps<IProps>();
const emits = defineEmits(["change"]);

const { setError } = useErrorToast();

const statusLoading = ref<boolean>(false);
const modal = ref<boolean>(false);
const accountData = ref<any>({});
const bankList = ref<ISelectList[]>([]);

const getBankList = () => {
  if (bankList.value.length) return;
  AdmManualService.GetBankSelectList().then((res) => {
    bankList.value = res.data;
  });
};

const sentRequest = async (submit: SubmitEventPromise) => {
  const { valid, errors } = await submit;
  if (errors && errors.length > 0) {
    document
      // @ts-ignore
      .getElementById(errors[0].id)
      ?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "center"
      });
  }

  if (valid) {
    statusLoading.value = true;
    ProjectService.CreateBankDetails({
      contractorId: props.contractorId,
      ...accountData.value
    })
      .then(() => {
        emits("change");
      })
      .catch((e: AxiosError) => {
        setError(e);
      })
      .finally(() => {
        statusLoading.value = false;
        modal.value = false;
      });
  }
};

const checkLength = () => {
  if (accountData.value?.accountCode && accountData.value?.accountCode?.length == 27) {
    accountData.value.bankId = bankList.value.find((item: any) => item.code == "00014")?.value;
  }
};
const getTitle = (item: any) => `${item.code} - ${item.text}`;

getBankList();
</script>
<template>
  <v-dialog v-model="modal" width="500">
    <template #activator="{ props }">
      <v-btn v-bind="props" color="info" :text="$t('addSettlementAccount')" :prepend-icon="PlusIcon" />
    </template>
    <div>
      <v-form @submit.prevent="sentRequest">
        <v-card>
          <v-card-title class="mb-4">{{ $t(`person`) }}</v-card-title>
          <v-card-text class="">
            <v-row>
              <v-col cols="12">
                <form-input v-model="accountData.accountName" :label="$t('accountName')" />
              </v-col>
              <v-col cols="12">
                <form-input
                  v-model="accountData.accountCode"
                  :label="$t('accountCode')"
                  v-mask="['####################', '###########################']"
                  @update:model-value="checkLength"
                />
              </v-col>
              <v-col cols="12">
                <form-select v-model="accountData.bankId" :label="$t('bank')" :list="bankList" :item-title="getTitle" />
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions>
            <v-row class="ma-0">
              <v-col class="text-right pa-0">
                <v-btn color="error" variant="flat" @click="modal = false">
                  {{ $t("no") }}
                </v-btn>
                <v-btn color="success" variant="flat" :loading="statusLoading" type="submit" class="ml-3">
                  {{ $t("yes") }}
                </v-btn>
              </v-col>
            </v-row>
          </v-card-actions>
        </v-card>
      </v-form>
    </div>
  </v-dialog>
</template>
