import ApiService from "../api.service";
const ContractRegistrationService = {
  GetList(data: object) {
    return ApiService.post("/ContractRegistration/GetList", data);
  },
  Get(id?: number) {
    if (!!id) {
      return ApiService.get(`/ContractRegistration/Get/${id}`);
    } else {
      return ApiService.get("/ContractRegistration/Get");
    }
  },

  Update(data: any) {
    if (!!data.id) {
      return ApiService.post(`/ContractRegistration/Update`, data);
    } else {
      return ApiService.post("/ContractRegistration/Create", data);
    }
  },
  Delete(id : number){
    return ApiService.post(`/ContractRegistration/Delete?id=${id}`, {})
  },
  FillContract(contractRegistrationId: number,projectId?: number){
    return ApiService.get(`/ContractRegistration/FillContract?contractRegistrationId=${contractRegistrationId}&projectId=${projectId}`)
  }
};
export default ContractRegistrationService;
