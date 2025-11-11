import { defineStore } from "pinia";
import { AxiosError } from "axios";
import BankDocumentService from "@/services/project/BankDocument.service";
interface state {
  data: any;
  loading: boolean;
  saveLoading: boolean;
  fillLoading?: boolean;
  fillData: any;
}

export const useBankDocument = defineStore("useBankDocument", {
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
      BankDocumentService.Get(id)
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
      BankDocumentService.Update(this.data)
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
        // const res = await BankDocumentService.FillContract(this.data.contractBookId, ownerId)
        // this.fillData = res.data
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
