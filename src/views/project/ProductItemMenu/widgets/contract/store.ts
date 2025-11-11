import { defineStore } from "pinia";
import { AxiosError } from "axios";
import ContractRegistrationService from "@/services/project/ContractRegistration.service";
interface state {
  data: any;
  loading: boolean;
  saveLoading: boolean;
  fillLoading?: boolean;
  fillData: any;
}

export const useContractRegistration = defineStore("useContractRegistration", {
  state: (): state => ({
    data: {},
    loading: false,
    saveLoading: false,
    fillLoading: false,
    fillData: {}
  }),
  getters: {
    getFillLoading(state) {
      return state.fillLoading;
    }
  },
  actions: {
    setData({ id, err, cb }: { err: (e: AxiosError<unknown>) => void; cb: () => void; id: number }) {
      this.loading = true;
      ContractRegistrationService.Get(id)
        .then((res) => {
          this.data = res.data;
          cb();
        })
        .catch((e) => {
          err(e);
        })
        .finally(() => {
          this.loading = false;
        });
    },
    saveData({ cb, err }: { cb: () => void; err: (e: any) => void }) {
      this.saveLoading = true;
      this.data.contractRegistrationSpecifications = this.fillData.allSpessificationMarketingResearches
      this.data.contractRegistrationSpecifications = this.data.contractRegistrationSpecifications
        .filter((item: any) => item.marketingResearch !== null);
      ContractRegistrationService.Update(this.data)
        .then(() => {
          cb();
        })
        .catch((e: unknown) => {
          if (e instanceof AxiosError)
            err(e);
        })
        .finally(() => {
          this.saveLoading = false;
        });
    },
    async onFillData(ownerId?: number) {
      this.fillLoading = true
      try {
        const res = await ContractRegistrationService.FillContract(this.data.contractBookId, ownerId)
        this.fillData = res.data
      }
      catch (e: unknown) {
        if (e instanceof AxiosError) { }
      }
      finally {
        this.fillLoading = false
      }
    }
  }
});
