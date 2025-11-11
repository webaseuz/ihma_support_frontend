import ApiService from "../api.service";

const ErpAdmManualService = {
  OrganizationClassificationSelectList() {
    return ApiService.get("/ErpAdmManual/OrganizationClassificationSelectList");
  },
  OrganizationSettlementAccountSelectList(payerInn: number) {
    return ApiService.get(`/ErpAdmManual/OrganizationSettlementAccountSelectList?payerInn=${payerInn}`);
  }
};

export default ErpAdmManualService;
