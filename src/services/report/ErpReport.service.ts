import ApiService from "../api.service";

const ErpReportService = {
  ContractRegistration(data: object) {
    return ApiService.post(`ErpReport/ContractRegistration`, data);
  },
  BankDocument(data: object) {
    return ApiService.post(`ErpReport/BankDocument`, data);
  },
  GetBankDetails(data: object) {
    return ApiService.post(`ErpReport/GetBankDetails`, data);
  },
  Facture(data: object) {
    return ApiService.post(`ErpReport/Facture`, data);
  },
  GetReportFormN2Actual(data: object) {
    return ApiService.post(`ErpReport/GetReportFormN2Actual`, data);
  },
  GetRestInfo(data: object) {
    return ApiService.post(`ErpReport/GetRestInfo`, data);
  },
  GetContractRegistrationSpecifications(contractRegistrationId: number) {
    return ApiService.get(`/ErpReport/GetContractRegistrationSpecifications?contractRegistrationId=${contractRegistrationId}`);
  }
};
export default ErpReportService;
