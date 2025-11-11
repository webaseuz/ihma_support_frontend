<script setup lang="ts">
import UiParentCard from "@/components/UiParentCard.vue";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { computed, ref } from "vue";
import PersonService from "@/services/others/person.service";
import { useManualStore } from "@/app/config/store/Manual";
import { UserInfo } from "@/components/UserInfo";
import ManualService from "@/services/others/manual.service";
import ResponsiblePersonService from "@/services/info/ResponsiblePerson.service";
import { SubmitEventPromise } from "vuetify";
import { useRouter, useRoute } from "vue-router";
import { notify } from "@kyvg/vue3-notification";
const router = useRouter();
const route = useRoute();
const positionTypeList = ref<any[]>([]);
const loading = ref(false);
const getLoading = ref(false);
const { setError } = useErrorToast();
const getSaveLoading = ref(false);
interface IData {
  positionTypeId?: number | null;
  person: any;
  state: null;
  positionType: null;
  id: number;
  fullName?: string;
  stateId: number;
}
const data = ref<IData>({
  positionTypeId: null,
  person: null,
  state: null,
  positionType: null,
  id: 0,
  stateId: 0
});

const Get = () => {
  const id = Number(route.params.id);
  getLoading.value = true;
  ResponsiblePersonService.Get(id)
    .then((res) => {
      data.value = res.data;
    })
    .catch((e) => {
      setError(e);
    })
    .finally(() => {
      getLoading.value = false;
    });
};

const manualStore = useManualStore();
const getUserData = (value: any) => {
  loading.value = true;
  PersonService.GetByPassportData(value)
    .then((res) => {
      data.value.person = res.data;
    })
    .catch((e) => {
      setError(e);
    })
    .finally(() => {
      loading.value = false;
    });
};

const saveData = async (submit: SubmitEventPromise) => {
  const { errors, valid } = await submit;

  if (errors && errors.length) {
    document.getElementById(String(errors[0].id))?.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "center"
    });
  }
  if (valid) {
    getSaveLoading.value = true;
    ResponsiblePersonService.Update(data.value)
      .then(() => {
        router.back();
        notify({
          title: "Success",
          type: "success"
        });
      })
      .catch((e) => {
        setError(e);
      })
      .finally(() => {
        getSaveLoading.value = false;
      });
  }
};

const GetPositionTypeSelectList = () => {
  ManualService.PositionTypeSelectList()
    .then((res) => {
      positionTypeList.value = res.data;
    })
    .catch((e) => {
      setError(e);
    });
};
const positionTypeFunc = (value: any) => {
  const obj = positionTypeList.value.find((item) => item.value === value);
  data.value.positionType = obj.text
};
GetPositionTypeSelectList();
Get();
manualStore.setStateSelectList();
const isView = computed(() => {
  return !!route.query.view;
});
</script>
<template>
  <div>
    <v-form v-if="!getLoading" @submit.prevent="saveData">
      <div v-if="Number(route.params.id) == 0">
        <UiParentCard class="py-2 mt-4">
          <set-passport-data
            :searchLading="loading"
            :person="data.person"
            :documentTypeList="manualStore.documentTypeList"
            @set-person="getUserData"
          />
        </UiParentCard>
        <UiParentCard class="text-center py-2 mt-4" v-if="loading">
          <v-progress-circular indeterminate></v-progress-circular>
        </UiParentCard>
        <UiParentCard class="mt-4" v-else-if="!loading && data.person">
          <UserInfo :person="data.person" pinfl docinfo>
            <template #rightCol>
              <form-select
                class="mt-2"
                :list="positionTypeList"
                v-model="data.positionTypeId"
                :disabled="isView"
                :label="$t('positionType')"
                required
                style="z-index: 2500"
              />
            </template>
          </UserInfo>
        </UiParentCard>
      </div>
      <div v-else>
        <UiParentCard>
          <v-row>
            <v-col cols="12" md="6">
              <form-input class="mt-1" disabled v-model="data.fullName" :label="$t('fullName')" required />
            </v-col>
            <v-col cols="12" md="6">
              <form-select
                :list="positionTypeList"
                :disabled="isView"
                @update:model-value="positionTypeFunc"
                v-model="data.positionTypeId"
                :label="$t('positionType')"
                required
              />
            </v-col>
            <v-col cols="12" md="6" class="py-0" v-if="+(route.params.id as string) != 0">
              <form-select :list="manualStore.stateSelectList" :disabled="isView" v-model="data.stateId" required :label="$t('state')"></form-select>
            </v-col>
          </v-row>
        </UiParentCard>
      </div>

      <div>
        <v-row class="mt-4">
          <v-col>
            <v-btn color="error" @click="router.back()" variant="flat">
              {{ $t("Back") }}
            </v-btn>
          </v-col>
          <v-col v-if="!isView" class="text-right">
            <v-btn color="success" variant="flat" type="submit" :loading="getSaveLoading" value="save">
              {{ Number(route.params.id) == 0 ? $t("Save") : $t("Update") }}
            </v-btn>
          </v-col>
        </v-row>
      </div>
    </v-form>

    <UiParentCard v-else class="text-center py-2 mt-4">
      <v-progress-circular indeterminate></v-progress-circular>
    </UiParentCard>
  </div>
</template>
