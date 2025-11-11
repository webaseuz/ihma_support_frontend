<script setup lang="ts">
import type { ISelectList } from "@/models/basic";
import { ref } from 'vue'
import AdmManualService from "@/services/others/admmanual.service";
interface IProps {
    livingAddress : any
}

const emits = defineEmits<{
    (e: 'setLivingAddress', value: any): void;
}>();
const props = defineProps<IProps>();
const regionsList = ref<ISelectList[]>([])
const districtList = ref<ISelectList[]>([])
const mfyList = ref<ISelectList[]>([])

const address = ref<any>({})
address.value = props.livingAddress || {}
console.log(address.value)
const setRegions = () => {
    AdmManualService.RegionSelectlist().then((res) => {
        regionsList.value = res.data;
    });
}
const ChangeRegion = (regionid: any) => {
    address.value.livingDistrictId = 0
    address.value.livingMfyId = 0
    getDistrictList(regionid)
    setLivingAddress()
}
const getDistrictList = (regionid: number) => {
    if (regionid) {
        AdmManualService.DistrictSelectList(regionid).then((res) => {
            districtList.value = res.data;
        });
    }
}
const ChangeDistrict = (regionId: number, districtId: number) => {
    address.value.livingMfyId = 0
    getMfyList(regionId, districtId)
    setLivingAddress()
}
const getMfyList = (regionId: number, districtId: number) => {
    AdmManualService.MfySelectList(regionId, districtId).then((res) => {
        mfyList.value = res.data;
    });
}
setRegions()
if (address.value && address.value.livingRegionId) {
    getDistrictList(address.value.livingRegionId)
    getMfyList(address.value.livingRegionId, address.value.livingDistrictId)
}
const setLivingAddress = () => {
    emits('setLivingAddress',props.livingAddress)
}
</script>

<template>
    <v-row v-if="address">
        <v-col cols="12">
            <v-alert class="mb-3 text-center" color="info" variant="tonal">
                <span style="font-size: 18px">
                    {{ $t('livingAddress') }}
                </span>
            </v-alert>
        </v-col>
        <v-col cols="3">
            <form-select :list="regionsList" v-model="address.livingRegionId" required :label="$t('region')"
                @update:modelValue="
                    ChangeRegion(
                        address.livingRegionId)
                    " :disabled="address.livingRegionId">
            </form-select>
        </v-col>
        <v-col cols="3">
            <form-select :list="districtList" v-model="address.livingDistrictId" required :label="$t('district')"
                @update:modelValue="
                    ChangeDistrict(
                        address.livingRegionId,
                        address.livingDistrictId
                    )
                    " :disabled="!!address.livingDistrictId">
            </form-select>
        </v-col>
        <v-col cols="3">
            <form-select :list="mfyList" @update:modelValue="setLivingAddress" v-model="address.livingMfyId" required :label="$t('livingMfy')">
            </form-select>
        </v-col>
        <v-col cols="6">
            <form-input v-model="address.livingAddress" @update:modelValue="setLivingAddress" required :label="$t('livingAddress')">
                <!-- :disabled="!!store.getData.livingDistrictId" -->
            </form-input>
        </v-col>

    </v-row>
</template>