import ApiService from "../api.service";

const AdmManualService = {
  TableSelectList() {
    return ApiService.get(`/AdmManual/TableSelectList`);
  },
  StateSelectList() {
    return ApiService.get("/AdmManual/StateSelectList");
  },
  LanguageSelectList() {
    return ApiService.get(`/AdmManual/LanguageSelectList`);
  },
  GenderSelectList() {
    return ApiService.get(`/AdmManual/GenderSelectList`);
  },
  StatusSelectList() {
    return ApiService.get("/AdmManual/StatusSelectList");
  },
  RegionSelectlist() {
    return ApiService.get("/AdmManual/RegionSelectlist");
  },
  DistrictSelectList(regionId: number | string) {
    return ApiService.get(`/AdmManual/DistrictSelectList/${regionId}`);
  },
  SectorSelectList() {
    return ApiService.get(`/AdmManual/SectorSelectList`);
  },
  DocumentTypeSelectList() {
    return ApiService.get(`/AdmManual/DocumentTypeSelectList`);
  },
  GetTemporaryResidenceTypeSelectList() {
    return ApiService.get(`/AdmManual/GetTemporaryResidenceTypeSelectList`);
  },
  MfySelectList(regionId: string | number, districtId: string | number) {
    return ApiService.get(`/AdmManual/MfySelectList?regionId=${regionId}&districtId=${districtId}`);
  },
  OrganizationSelectList() {
    return ApiService.get(`/AdmManual/OrganizationSelectList`);
  },
};
export default AdmManualService;
