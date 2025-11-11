import { defineStore } from "pinia";
import AdmManualService from "@/services/others/admmanual.service";
import { ILanguageList, ISelectList } from "@/models/basic";

export const useAdmManualStore = defineStore({
  id: "AdmManual",
  state: () => ({
    StatusList: [] as ISelectList[],
    StatusListLoading: false,
    StateList: [] as ISelectList[],
    StateListLoading: false,
    LanguageList: [] as ILanguageList[],
    LanguageListLoading: false,
    GenderList: [] as ISelectList[],
    GenderListLoading: false,
    TableList: [] as ISelectList[],
    TableListLoading: false,
    PositionList: [] as ISelectList[],
    PositionListLoading: false,
    DocumentTypeList: [] as ISelectList[],
    DocumentTypeListLoading: false,
    OrganizationSettlementAccountList: [] as ISelectList[],
    OrganizationSettlementAccountListLoading: false,
    ItemOfExpenseSelectList: [] as ISelectList[],
    ItemOfExpenseSelectListLoading: false,
    UnitOfMeasureSelectList: [] as ISelectList[],
    UnitOfMeasureSelectListLoading: false,
    ContractorSelectList: [] as ISelectList[],
    RegionSelectList: [] as ISelectList[]
  }),
  actions: {
    fetchStatusList() {
      if (this.StatusList.length == 0) {
        this.StatusListLoading = true;
        AdmManualService.StatusSelectList()
          .then((res) => {
            this.StatusList = res.data;
          })
          .finally(() => {
            this.StatusListLoading = false;
          });
      }
    },
    fetchStateList() {
      if (this.StateList.length == 0) {
        this.StateListLoading = true;
        AdmManualService.StateSelectList()
          .then((res) => {
            this.StateList = res.data;
          })
          .finally(() => {
            this.StateListLoading = false;
          });
      }
    },
    fetchLanguageList() {
      if (this.LanguageList.length == 0) {
        this.LanguageListLoading = true;
        AdmManualService.LanguageSelectList()
          .then((res) => {
            this.LanguageList = res.data;
          })
          .finally(() => {
            this.LanguageListLoading = false;
          });
      }
    },
    fetchGenderList() {
      if (this.GenderList.length == 0) {
        this.GenderListLoading = true;
        AdmManualService.GenderSelectList()
          .then((res) => {
            this.GenderList = res.data;
          })
          .finally(() => {
            this.GenderListLoading = false;
          });
      }
    },
    fetchTableList() {
      if (this.TableList.length == 0) {
        this.TableListLoading = true;
        AdmManualService.TableSelectList()
          .then((res) => {
            this.TableList = res.data;
          })
          .finally(() => {
            this.TableListLoading = false;
          });
      }
    },
    // fetchPositionList() {
    //   if (this.PositionList.length == 0) {
    //     this.PositionListLoading = true;
    //     AdmManualService.PositionSelectList()
    //       .then((res) => {
    //         this.PositionList = res.data;
    //       })
    //       .finally(() => {
    //         this.PositionListLoading = false;
    //       });
    //   }
    // },
    fetchDocumentTypeList() {
      if (this.DocumentTypeList.length == 0) {
        this.DocumentTypeListLoading = true;
        AdmManualService.DocumentTypeSelectList()
          .then((res) => {
            this.DocumentTypeList = res.data;
          })
          .finally(() => {
            this.DocumentTypeListLoading = false;
          });
      }
    },
    fetchOrganizationSettlementAccountList() {
      if (this.OrganizationSettlementAccountList.length == 0) {
        this.OrganizationSettlementAccountListLoading = true;
        AdmManualService.OrganizationSettlementAccountSelectList()
          .then((res) => {
            this.OrganizationSettlementAccountList = res.data;
          })
          .finally(() => {
            this.OrganizationSettlementAccountListLoading = false;
          });
      }
    },
    // fetchItemOfExpenseSelectList() {
    //   if (this.ItemOfExpenseSelectList.length == 0) {
    //     this.ItemOfExpenseSelectListLoading = true;
    //     AdmManualService.ItemOfExpenseSelectList()
    //       .then((res) => {
    //         this.ItemOfExpenseSelectList = res.data;
    //       })
    //       .finally(() => {
    //         this.ItemOfExpenseSelectListLoading = false;
    //       });
    //   }
    // },
    // fetchUnitOfMeasureSelectList() {
    //   if (this.UnitOfMeasureSelectList.length == 0) {
    //     this.UnitOfMeasureSelectListLoading = true;
    //     AdmManualService.UnitOfMeasureSelectList()
    //       .then((res) => {
    //         this.UnitOfMeasureSelectList = res.data;
    //       })
    //       .finally(() => {
    //         this.UnitOfMeasureSelectListLoading = false;
    //       });
    //   }
    // },
    // fetchContractorSelectList() {
    //   if (this.ContractorSelectList.length == 0) {
    //     AdmManualService.ContractorSelectList().then((res) => {
    //       this.ContractorSelectList = res.data;
    //     });
    //   }
    // },
    fetchRegionSelectList() {
      if (this.RegionSelectList.length == 0) {
        AdmManualService.RegionSelectlist().then((res) => {
          this.RegionSelectList = res.data;
        });
      }
    }
  },
  getters: {}
});