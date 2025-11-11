import { defineStore } from "pinia";
import { AxiosError } from "axios";
import { ISelectList } from "@/models/basic";
import ManualService from "@/services/others/manual.service";
import ProductClassifierService from "@/services/info/ProductClassifier.service";
import MarketingResearchService from "@/services/project/MarketingResearch.service";
import AdmManualService from "@/services/others/admmanual.service";
interface state {
  data: any;
  loading: boolean;
  saveLoading: boolean;
  purchaseTypeList: ISelectList[];
  sourceTypeList: ISelectList[];
  productClassifierList: ISelectList[];
  enktList: ISelectList[];
}

export const useMarketingResearch = defineStore("useMarketingResearch", {
  state: (): state => ({
    data: {
      id: 0,
      docNumber: "",
      code: "",
      budgetAmount: 0,
      expenseFormId: 0,
      title: "",
      expireOn: "",
      responsiblePersonId: 0,
      docOn: "",
      details: "",
      organizationId: 0,
      projectBaseDoc: {
        id: 0,
        decreeNumber: "",
        decreeOn: "",
        decreeName: "",
        decreeTypeId: 0,
        files: []
      },
      projectExpenseCategories: [],
      projectReceivers: [],
      projectAdditionalMembers: [],
      files: [],
      tableId: null
    },
    loading: false,
    saveLoading: false,
    purchaseTypeList: [],
    sourceTypeList: [],
    productClassifierList: [],
    enktList: []
  }),
  actions: {
    setData({ id, err, cb }: { err: (e: AxiosError<unknown>) => void; cb: () => void; id: number }) {
      this.loading = true;
      MarketingResearchService.Get(id)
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
      MarketingResearchService.Update(this.data)
        .then(() => {
          cb();
        })
        .catch((e) => {
          err(e);
        })
        .finally(() => {
          this.saveLoading = false;
        });
    },
    setpurchaseType() {
      ManualService.PurchaseTypeSelectList().then((res) => {
        this.purchaseTypeList = res.data;
      });
    },
    setsourceType() {
      ManualService.SourceTypeSelectList().then((res) => {
        this.sourceTypeList = res.data;
      });
    },
    setproductClassifier() {
      ProductClassifierService.GetAsSelectList("?isGroup=false").then((res) => {
        this.productClassifierList = res.data;
      });
    },
    setenkt() {
      AdmManualService.ENKTSelectList().then((res) => {
        this.enktList = res.data;
      });
    }
  }
});
