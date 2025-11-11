<script setup lang="ts">
import { ref, computed } from "vue";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { ISetPassportData } from "@/components/setPassportData/types";
import PersonService from "@/services/others/person.service";
import RegisteredAddress from "./RegisteredAddress.vue";
import { ChevronRightIcon } from "vue-tabler-icons";
interface IProps {
  modelValue: any;
  isView?: boolean;
  data?: any;
  livingAddress?: any;
  phoneNumber?: boolean | string;
  isCanSearch?: boolean;
}
const person = ref<any>(null);
// const data = ref<any>({});
const loading = ref<boolean>(false);
const props = defineProps<IProps>();
const { setError } = useErrorToast();
const emits = defineEmits<{
  (e: "setPerson", value: any): void;
  (e: "setLivingAddress", value: any): void;
  (e: "update:modelValue", value: any): void;
}>();
// data.value = props.data || {};
var data = computed<any>({
  get: () => {
    return props.modelValue || {};
  },
  set: (val) => emits("update:modelValue", val)
});
if (data.value && data.value.id) {
  PersonService.GetPhotoFromGSP(data.value.id).then((res) => {
    data.value.photo = res.data.base64String;
  });
}

const searchPerson = async (values: ISetPassportData) => {
  loading.value = true;
  PersonService.GetByPassportData(values)
    .then(async (res) => {
      data = res.data;
      console.log(data, res.data);
      loading.value = false;
      emits("setPerson", data);
      values.seria = "";
      values.number = "";
      values.dateOfBirth = "";
    })
    .catch((e) => {
      setError(e);
      loading.value = false;
    });
};
const setLivingAddress = (value: any) => {
  emits("setLivingAddress", value);
};
</script>

<template>
  <div>
    <!-- GETBYPASSPORTDATA FIELDS -->
    <SetPersonData :person="data" :search-lading="loading" @set-person="searchPerson" ref="person" v-if="isCanSearch" />

    <!-- RETURNED DATA FROM API GETBYPASSPORTDATA  -->
    <v-row v-if="data && data.fullName && !loading">
      <v-col cols="2">
        <img style="width: 70%" :src="'data:image/png;base64,' + data.photo" alt="" />
      </v-col>
      <v-col :cols="props.isView ? 10 : 5">
        <v-card variant="outlined" class="py-2">
          <v-list-item value="wifi" active-color="primary">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("fullName") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ data.fullName }}
              </div>
            </div>
          </v-list-item>
          <v-list-item value="bluetooth" active-color="primary">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("genderName") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ data?.genderName }}
              </div>
            </div>
          </v-list-item>
          <v-list-item value="wifi" active-color="primary">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("birthOn") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ data?.birthOn }}
              </div>
            </div>
          </v-list-item>
          <v-list-item value="wifi" active-color="primary">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("pinfl") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ data?.pinfl }}
              </div>
            </div>
          </v-list-item>
          <v-list-item value="wifi" active-color="primary">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("nationalityName") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ data?.nationalityName }}
              </div>
            </div>
          </v-list-item>
          <v-list-item value="wifi" active-color="primary" v-if="phoneNumber">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("phoneNumber") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ typeof phoneNumber == 'string' ? phoneNumber : data?.phoneNumber }}
              </div>
            </div>
          </v-list-item>
        </v-card>
      </v-col>
      <v-col cols="5">
        <v-card variant="outlined" class="py-2" v-if="!props.isView">
          <v-list-item value="bluetooth2" active-color="primary">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("pensionType") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ data.pension?.pensionType || "-" }}
              </div>
            </div>
          </v-list-item>
          <v-list-item value="bluetooth3" active-color="primary">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("pensionAmount") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ data.pension?.amount || "-" }}
              </div>
            </div>
          </v-list-item>
          <v-list-item value="bluetooth2" active-color="primary" v-if="!props.isView">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("disabilityGroup") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ data.disabilityGroup || "-" }}
              </div>
            </div>
          </v-list-item>
          <v-list-item value="bluetooth2" active-color="primary" v-if="props.isView">
            <div class="d-flex align-center">
              <ChevronRightIcon size="22" stroke-width="1.5" class="mr-2" />
              <div class="ml-3">
                {{ $t("address") }}
              </div>
              <div class="ml-auto" style="font-weight: bold">
                {{ data?.livingAddress.address || "-" }}
              </div>
            </div>
          </v-list-item>
        </v-card>
      </v-col>
    </v-row>
    <RegisteredAddress v-if="data && data.fullName && !props.isView" :livingAddress="props.livingAddress" @set-living-address="setLivingAddress" />
  </div>
</template>
