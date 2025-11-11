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
  OrganizationSettlementAccountSelectList() {
    return ApiService.get(`/AdmManual/OrganizationSettlementAccountSelectList`);
  },
  ItemOfExpensesSelectList() {
    return ApiService.get(`/AdmManual/ItemOfExpensesSelectList`);
  },
  MinimumValueTypeSelectList() {
    return ApiService.get(`/AdmManual/MinimumValueTypeSelectList`);
  },
  OrganizationSettlementAccountPensionTypeSelectList() {
    return ApiService.get(`/AdmManual/OrganizationSettlementAccountPensionTypeSelectList`);
  },
  GetDisabilityReasonSelectList() {
    return ApiService.get(`/AdmManual/GetDisabilityReasonSelectList`);
  },
  PlasticCardTypeSelectList() {
    return ApiService.get(`/AdmManual/PlasticCardTypeSelectList`);
  },
  GetMfyAttachedMemberSelectList() {
    return ApiService.get(`/AdmManual/GetMfyAttachedMember`);
  },
  GetTableColumn(tableId: any) {
    return ApiService.get(`/AdmManual/GetTableColumn/${tableId}`);
  },
  KinshipDegreeSelectList() {
    return ApiService.get(`/AdmManual/KinshipDegreeSelectList`);
  },
  GetBankSelectList() {
    return ApiService.get(`/AdmManual/GetBankSelectList`);
  },
  Icd10SelectList(parentId?: any) {
    if (parentId) {
      return ApiService.get(`/AdmManual/Icd10SelectList?parentId=${parentId}`);
    } else {
      return ApiService.get(`/AdmManual/Icd10SelectList`);
    }
  },
  CommissionMemberTypeSelectList() {
    return ApiService.get(`/AdmManual/CommissionMemberTypeSelectList`);
  },
  ChildIllnessSelectList(bithOn: string, parentId: number | string) {
    return ApiService.get(`/AdmManual/ChildIllnessSelectList?bithOn=${bithOn}&parentId=${parentId}`);
  },
  PomClassificatorSelectList(level?: number) {
    if (level) {
      return ApiService.get(`/AdmManual/PomClassificatorSelectList?level=${level}`);
    } else {
      return ApiService.get(`/AdmManual/PomClassificatorSelectList`);
    }
  },
  GetAsPagedSelectList(data: any) {
    return ApiService.post(`/AdmManual/MxikAsPagedSelectList`, data);
  },
  MarketPlaceSelectList() {
    return ApiService.get(`/AdmManual/MarketPlaceSelectList`);
  },
  ContractorSelectList(id: string | number) {
    return ApiService.get(`/AdmManual/GetContractorSelectList?scopeId=${id}`);
  },
  CompilationSelectList(params: string = "?classficatorId=") {
    return ApiService.get(`/AdmManual/CompilationSelectList${params}`);
  },
  TaskTypeSelectList() {
    return ApiService.get(`/AdmManual/TaskTypeSelectList`);
  },
  TaskPrioritySelectList() {
    return ApiService.get(`/AdmManual/TaskPrioritySelectList`);
  },
  ContractorRejectReasonSelectList() {
    return ApiService.get(`/AdmManual/ContractorRejectReasonSelectList`);
  },
  AppSelectList() {
    return ApiService.get(`/AdmManual/ContractorRejectReasonSelectList`);
  },
  MeasureSelectList() {
    return ApiService.get(`/AdmManual/MeasureSelectList`);
  },
  ENKTSelectList() {
    return ApiService.get("/AdmManual/ENKTSelectList");
  }
};
export default AdmManualService;
