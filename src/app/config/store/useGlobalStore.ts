import { ISelectList } from "@/models/basic";
import AdmManualService from "@/services/others/admmanual.service";
import { defineStore } from "pinia";

interface IUseGlobalStore {
  organizations: ISelectList[];
  regions: ISelectList[];
  documentTypeList: ISelectList[];
}

export const useGlobalStore = defineStore("global-store", {
  state: (): IUseGlobalStore => ({
    organizations: [],
    regions: [],
    documentTypeList: [],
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
    },
  },
  actions: {
    setOrganizations() {
      if (this.organizations && this.organizations.length > 0) {
        return;
      }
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

      // AdmManualService.DocumentTypeSelectList().then((res) => {
      //   this.documentTypeList = res.data;
      // });
    },
  },
});
