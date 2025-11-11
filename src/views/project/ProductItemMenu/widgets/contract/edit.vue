<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { storeToRefs } from 'pinia';

//store
import { useContractRegistration } from './store';

//components and widgets
import UiParentCard from '@/components/UiParentCard.vue';
import ContractRegistartionList from './widgets/ContractRegistartionList.vue';
import FormSelectModal from "@/components/form/FormSelectModal.vue";

//composables and utils
import { useErrorToast } from '@/utils/helpers/useErrorToast';
import { useRoute, useRouter } from 'vue-router';
import { AxiosError } from 'axios';
import { useGlobal } from '@/composables/useGlobal';
import { SubmitEventPromise } from 'vuetify';

import { EyeIcon } from 'vue-tabler-icons';

const route = useRoute();
const router = useRouter()
const { setError } = useErrorToast();
const store = useContractRegistration();
const { data } = storeToRefs(store);
const { parseNumber } = useGlobal();

const loading = ref<boolean>(false);
const selectedContract = ref<any>(null);
const selectedFillData = ref<any>(null)
const selectedFillDataIndex = ref<number>(-1)
const DEFAULT_VALUES = ref<any>(data.value)
const marketingResearchDialog = ref<boolean>(false)
const menu = ref<boolean>(false)

const onSave = async (submit: SubmitEventPromise) => {
    const { valid } = await submit
    if (valid) {
        store.saveData({
            err(e) {
                setError(e);
            },
            cb() {
                router.back();
            }
        });
    }
    //save logic here
};

const onChangeContract = (contract: any) => {
    store.fillData.allSpessificationMarketingResearches = []
    selectedContract.value = contract;
    const docNumber = data.value.docNumber
    const docOn = data.value.docOn
    data.value = {
        ...DEFAULT_VALUES.value,
        ...contract,
        docNumber: docNumber,
        docOn: docOn,
        contractBookId: contract.id,
        id: Number(route.params.id) || 0,
        projectId: Number(route.query.ownerId) || 0
    }
};
const onFill = async () => {
    try {
        await store.onFillData(Number(route.query.ownerId));
    } catch (e: unknown) {
        if (e instanceof AxiosError)
            setError(e);
    }
};
const onSelectFillData = (item: any, index: number) => {
    selectedFillData.value = item
    selectedFillDataIndex.value = index
    marketingResearchDialog.value = true

}

const onSelectMrktRsrch = (item: any) => {
    store.fillData.allSpessificationMarketingResearches[selectedFillDataIndex.value].marketingResearch = item
    store.fillData.allSpessificationMarketingResearches[selectedFillDataIndex.value].marketingResearchId = item.id
    marketingResearchDialog.value = false
}
onMounted(() => {
    const id = +route.params.id;
    store.setData({
        id,
        err(e) {
            setError(e);
        },
        cb() {
            store.fillData.allSpessificationMarketingResearches = data.value.contractRegistrationSpecifications
        }
    });
});
onUnmounted(() => {
    store.$reset();
});
</script>
<template>
    <div>
        <UiParentCard class="text-center" v-if="loading">
            <v-progress-circular indeterminate></v-progress-circular>
        </UiParentCard>
        <template v-if="data && !loading">
            <v-form @submit.prevent="onSave">
                <UiParentCard>
                    <v-row>
                        <v-col>
                            <FormSelectModal v-model="data.contractBookId" v-model:model-title="data.treasId"
                                @update:data="
                                    (e) => onChangeContract(e)" :label="$t('contract')" :placeholder="$t('contract')"
                                :component="ContractRegistartionList" required min-width="80%" />
                        </v-col>
                    </v-row>
                </UiParentCard>
                <v-row class="mt-2" v-if="data.contractBookId">
                    <v-col>
                        <UiParentCard>
                            <p>{{ $t('docNumber') }} : <b> {{ data.docNumber }} </b></p>
                            <p>{{ $t('docOn') }} : <b> {{ data.docOn }} </b></p>
                            <p>{{ $t('message') }} : <b> {{ data.message }} </b></p>
                            <p>{{ $t('regNumber') }} : <b> {{ data.regNumber }} </b></p>

                            <p>{{ $t('regOn') }} : <b> {{ data.regOn }} </b></p>
                            <p>{{ $t('regSum') }} : <b> {{ data.regSum }} </b></p>
                            <p>{{ $t('nfsSum') }} : <b> {{ data.nfsSum }} </b></p>
                            <p>{{ $t('avansSum') }} : <b> {{ data.avansSum }} </b></p>
                            <p>{{ $t('avansDay') }} : <b> {{ data.avansDay }} </b></p>
                            <p>{{ $t('details') }} : <b> {{ data.details }} </b></p>

                            <p>{{ $t('contractNumber') }} : <b> {{ data.contractNumber }} </b></p>
                            <p>{{ $t('contractOn') }} : <b> {{ data.contractOn }} </b></p>
                            <p>{{ $t('contractorName') }} : <b> {{ data.contractorName }} </b></p>

                        </UiParentCard>
                    </v-col>
                    <v-col>
                        <UiParentCard>
                            <p>{{ $t('contractorInn') }} : <b> {{ data.contractorInn }} </b></p>
                            <p>{{ $t('contractorPinfl') }} : <b> {{ data.contractorPinfl }} </b></p>
                            <p>{{ $t('contractorBankCode') }} : <b> {{ data.contractorBankCode }} </b></p>

                            <p>{{ $t('contractorBankAccount') }} : <b> {{ data.contractorBankAccount }} </b></p>
                            <p>{{ $t('contractorSettlementCode') }} : <b> {{ data.contractorSettlementCode }} </b></p>
                            <p>{{ $t('settlementAccountCode') }} : <b> {{ data.settlementAccountCode }} </b></p>
                            <p>{{ $t('docType') }} : <b> {{ data.docType }} </b></p>
                            <p>{{ $t('fileName') }} : <b> {{ data.fileName }} </b></p>
                            <p>{{ $t('itemOfExpense') }} : <b> {{ data.itemOfExpense }} </b></p>

                            <p>{{ $t('ticket') }} : <b> {{ data.ticket }} </b></p>
                            <p>{{ $t('beginDate') }} : <b> {{ data.beginDate }} </b></p>
                            <p>{{ $t('endDate') }} : <b> {{ data.endDate }} </b></p>
                            <p>{{ $t('typeInfo') }} : <b> {{ data.typeInfo }} </b></p>
                            <p>{{ $t('treasStatus') }} : <b> {{ data.treasStatus }} </b></p>
                            <p>{{ $t('documentType') }} : <b> {{ data.documentType }} </b></p>
                        </UiParentCard>
                    </v-col>
                </v-row>
                <UiParentCard class="mt-3" v-if="data.contractBookId">
                    <v-row v-if="selectedContract">
                        <v-spacer></v-spacer>
                        <v-btn @click="onFill" variant="flat" color="success" :loading="store.getFillLoading">
                            <v-icon>mdi-download</v-icon> {{ $t('fill') }}</v-btn>
                    </v-row>
                    <v-row>
                        <v-col>
                            <v-table density="compact">
                                <thead>
                                    <tr>
                                        <th class="c font-weight-black text-center">{{ $t('specificationName') }}</th>
                                        <th class="border font-weight-black text-center">{{ $t('specificationCode') }}
                                        </th>
                                        <th class="border font-weight-black text-center">{{ $t('itemOfExpense') }}</th>
                                        <th class="border font-weight-black text-center">{{ $t('price') }}</th>
                                        <th class="border font-weight-black text-center">{{ $t('totalSum') }}</th>
                                        <th class="border font-weight-black text-center">{{ $t('unitOfMeasure') }}</th>
                                        <th class="border font-weight-black text-center">{{ $t('marketingResearch') }}
                                        </th>
                                        <th class="border font-weight-black text-center">{{ $t('actions') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <template
                                        v-if="store.fillData.allSpessificationMarketingResearches && store.fillData.allSpessificationMarketingResearches.length > 0">
                                        <tr v-for="(item, index) in store.fillData.allSpessificationMarketingResearches"
                                            :key="index">
                                            <td class="border text-center">{{ item.specificationName }}</td>
                                            <td class="border text-center">{{ item.specificationCode }}</td>
                                            <td class="border text-center">{{ item.itemOfExpense }}</td>
                                            <td class="border text-center">{{ parseNumber(item.price) }}</td>
                                            <td class="border text-center">{{ parseNumber(item.totalSum) }}</td>
                                            <td class="border text-center">{{ item.unitOfMeasure }}</td>
                                            <td class="border text-center">
                                                <v-menu open-on-hover v-model="menu" :close-on-content-click="false"
                                                    location="end">
                                                    <template v-slot:activator="{ props }">
                                                        <EyeIcon v-bind="props"></EyeIcon>
                                                    </template>

                                                    <v-card min-width="300" class="pa-3">
                                                        <span v-if="item.marketingResearch"> 1. {{$t('projectProductItem') }} : 
                                                            <b>{{ item.marketingResearch.projectProductItem }}</b>
                                                        </span><br>
                                                        <span v-if="item.marketingResearch"> 2.{{ $t('enktCode') }} :
                                                            <b>{{item.marketingResearch.enktCode }}</b> </span> <br>
                                                        <span v-if="item.marketingResearch"> 3.{{ $t('unitPrice') }} :
                                                            <b>{{ parseNumber(item.marketingResearch.unitPrice) }}</b>
                                                        </span> <br>
                                                        <span v-if="item.marketingResearch"> 4.{{ $t('quantity') }} :
                                                            <b>{{parseNumber(item.marketingResearch.quantity) }}</b>
                                                        </span> <br>
                                                        <span v-if="item.marketingResearch"> 5.{{ $t('totalAmount') }} :
                                                            <b>{{ parseNumber(item.marketingResearch.totalAmount) }}</b>
                                                        </span>
                                                    </v-card>
                                                </v-menu>
                                            </td>
                                            <td class="border text-center">
                                                <div v-if="selectedContract">
                                                    <v-chip style="cursor:pointer"
                                                        :color="item.marketingResearchId ? 'success' : 'info'">
                                                        <v-tooltip v-if="item.marketingResearchId" :text="$t('selected')">
                                                            <template v-slot:activator="{ props }">
                                                                <v-icon v-bind="props">mdi-check</v-icon>
                                                            </template>
                                                        </v-tooltip>
                                                        <v-icon @click="onSelectFillData(item, index)"
                                                            v-else>mdi-plus</v-icon>
                                                    </v-chip>
                                                </div>
                                            </td>
                                        </tr>
                                    </template>
                                    <template v-else>
                                        <tr>
                                            <td colspan="8" class="text-center">
                                                {{ $t('NotFound') }}
                                            </td>
                                        </tr>
                                    </template>
                                </tbody>
                            </v-table>
                        </v-col>
                    </v-row>

                </UiParentCard>
                <UiParentCard class="mt-3 d-flex">
                    <v-row>
                        <v-btn color="error" @click="router.back()" variant="flat">{{ $t('Back') }}</v-btn>
                        <v-spacer></v-spacer>
                        <v-btn type="submit" :loading="store.saveLoading" color="success" variant="flat">{{ $t('Save')
                            }}</v-btn>
                    </v-row>
                </UiParentCard>
            </v-form>
            <v-dialog v-model="marketingResearchDialog" width="900">

                <v-card class="pa-4">
                    <h3>{{ $t('marketingResearch') }}</h3>
                    <v-table density="compact">
                        <thead>
                            <tr>
                                <th class="font-weight-black">{{ $t('projectProductItem') }}</th>
                                <th class="font-weight-black">{{ $t('measureType') }}</th>
                                <th class="font-weight-black">{{ $t('enktCode') }}</th>
                                <th class="font-weight-black">{{ $t('unitPrice') }}</th>
                                <th class="font-weight-black">{{ $t('quantity') }}</th>
                                <th class="font-weight-black">{{ $t('totalAmount') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in store.fillData.unmatchedMarketingResearches" :key="index"
                                @dblclick="onSelectMrktRsrch(item)">
                                <td>{{ item.projectProductItem }}</td>
                                <td>{{ item.measureType }}</td>
                                <td>{{ item.enktCode }}</td>
                                <td>{{ parseNumber(item.unitPrice) }}</td>
                                <td>{{ parseNumber(item.quantity) }}</td>
                                <td>{{ parseNumber(item.totalAmount) }}</td>
                            </tr>
                        </tbody>
                    </v-table>
                </v-card>
            </v-dialog>
        </template>
    </div>
</template>