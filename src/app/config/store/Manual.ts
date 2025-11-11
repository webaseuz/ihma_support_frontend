import { defineStore } from "pinia";
import { ILanguageList, ISelectList } from "@/models/basic";
import AdmManualService from "@/services/others/admmanual.service";

export const useManualStore = defineStore({
  id: "Manual",
  state: () => ({
    LanguageList: [] as ILanguageList[],
    LanguageListLoading: false,
    organizations: [] as ISelectList[],
    regions: [] as ISelectList[],
    stateSelectList: [] as ISelectList[],
    documentTypeList: [] as ISelectList[]
  }),
  getters: {
    getOrganizations(): ISelectList[] {
      return this.organizations;
    },

    getRegions(): ISelectList[] {
      return this.regions;
    },
    getDocumentTypeList(): ISelectList[] {
      return this.documentTypeList;
    }
  },
  actions: {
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
    setOrganizations() {
      AdmManualService.OrganizationSelectList().then((res) => {
        this.organizations = res.data;
      });
    },

    setRegions() {
      if (this.regions && this.regions.length > 0) {
        return;
      }
      AdmManualService.RegionSelectlist().then((res) => {
        this.regions = res.data;
      });
    },
    setDocumentTypeList() {
      if (this.documentTypeList && this.documentTypeList.length > 0) {
        return;
      }

      AdmManualService.DocumentTypeSelectList().then((res) => {
        this.documentTypeList = res.data;
      });
    },
    setStateSelectList() {
      if (this.stateSelectList && this.stateSelectList.length > 0) return;

      AdmManualService.StateSelectList().then((res) => {
        this.stateSelectList = res.data;
      });
    }
  }
});
