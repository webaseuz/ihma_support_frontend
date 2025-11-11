<script setup lang="ts">
import type { ISelectList } from "@/models/basic";
import { ref } from "vue";
import AdmManualService from "@/services/others/admmanual.service";
interface IProps {
  address?: any;
}
const address = ref<any>({});
const props = defineProps<IProps>();
address.value = props.address || {};

const emits = defineEmits<{
  (e: "setLivingAddress", value: any): void;
}>();

const regionsList = ref<ISelectList[]>([]);
const districtList = ref<ISelectList[]>([]);
const mfyList = ref<ISelectList[]>([]);
const temporaryResidenceTypeList = ref<ISelectList[]>([]);

const setRegions = () => {
  AdmManualService.RegionSelectlist().then((res) => {
    regionsList.value = res.data;
  });
};
const setTemporaryResidenceType = () => {
  AdmManualService.GetTemporaryResidenceTypeSelectList().then((res) => {
    temporaryResidenceTypeList.value = res.data;
  });
};
const ChangeRegion = (regionid: any) => {
  address.value.temporaryDistrictId = null;
  address.value.temporaryMfyId = null;
  getDistrictList(regionid);
  setLivingAddress();
};
const getDistrictList = (regionid: number) => {
  if (regionid) {
    AdmManualService.DistrictSelectList(regionid).then((res) => {
      districtList.value = res.data;
    });
  }
};
const ChangeDistrict = (regionId: number, districtId: number) => {
  address.value.temporaryMfyId = null;
  getMfyList(regionId, districtId);
  setLivingAddress();
};

const getMfyList = (regionId: number, districtId: number) => {
  AdmManualService.MfySelectList(regionId, districtId).then((res) => {
    mfyList.value = res.data;
  });
};

setRegions();
setTemporaryResidenceType();
if (address.value && address.value.temporaryRegionId) {
  getDistrictList(address.value.temporaryRegionId);
  getMfyList(address.value.temporaryRegionId, address.value.livingDistrictId);
}
const setLivingAddress = () => {
  emits("setLivingAddress", address.value);
};
</script>

<template>
  <v-row v-if="address.isTemporary">
    <v-col cols="12">
      <v-alert class="mb-3 text-center" color="info" variant="tonal">
        <span style="font-size: 18px">
          {{ $t("temporaryAddress") }}
        </span>
      </v-alert>
    </v-col>
    <v-col cols="3">
      <form-select
        :list="regionsList"
        required
        v-model="address.temporaryRegionId"
        :label="$t('region')"
        @update:modelValue="ChangeRegion(address.temporaryRegionId)"
      >
      </form-select>
    </v-col>
    <v-col cols="3">
      <form-select
        :list="districtList"
        required
        v-model="address.temporaryDistrictId"
        :label="$t('district')"
        @update:modelValue="
          ChangeDistrict(address.temporaryRegionId, address.temporaryDistrictId)
        "
      >
      </form-select>
    </v-col>
    <v-col cols="3">
      <form-select
        :list="mfyList"
        @update:modelValue="setLivingAddress"
        required
        v-model="address.temporaryMfyId"
        :label="$t('livingMfy')"
      >
      </form-select>
    </v-col>
    <v-col cols="3">
      <form-input
        required
        @update:modelValue="setLivingAddress"
        v-model="address.temporaryAddress"
        :label="$t('address')"
      >
      </form-input>
    </v-col>
    <v-col cols="3" class="py-0">
      <form-select
        :list="temporaryResidenceTypeList"
        required
        v-model="address.temporaryResidenceTypeId"
        :label="$t('temproraryResidenceType')"
        :placeholder="$t('temproraryResidenceType')"
      >
      </form-select>
    </v-col>
  </v-row>
</template>
