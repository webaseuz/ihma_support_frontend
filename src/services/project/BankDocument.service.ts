import ApiService from "../api.service";
const BankDocumentService = {
  GetList(data: object) {
    return ApiService.post("/BankDocument/GetList", data);
  },
  Get(id?: number) {
    if (!!id) {
      return ApiService.get(`/BankDocument/Get/${id}`);
    } else {
      return ApiService.get("/BankDocument/Get");
    }
  },

  Update(data: any) {
    if (!!data.id) {
      return ApiService.post(`/BankDocument/Update`, data);
    } else {
      return ApiService.post("/BankDocument/Create", data);
    }
  },
  Delete(id : number){
    return ApiService.post(`/BankDocument/Delete?id=${id}`, {})
  },
  InitAndGetWithoutScope(data : any){
    return ApiService.post(`/BankDocument/InitAndGetWithoutScope`,data)
  },
  CreateBankDetails(data : any){
    return ApiService.post(`/BankDocument/CreateBankDetails`,data)
  }
};
export default BankDocumentService;
