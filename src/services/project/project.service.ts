import ApiService from "../api.service";
const ProjectService = {
  GetList(data: object) {
    return ApiService.post("/Project/GetList", data);
  },
  Get(id?: number) {
    if (!!id) {
      return ApiService.get(`/Project/Get/${id}`);
    } else {
      return ApiService.get("/Project/Get");
    }
  },
  SentToProductItem(data: { id: number; message: string }) {
    return ApiService.post(`/Project/SentToProductItem`, data);
  },

  Update(data: any) {
    if (!!data.id) {
      return ApiService.post(`/Project/Update`, data);
    } else {
      return ApiService.post("/Project/Create", data);
    }
  },
  InitAndGetWithoutScope(data: any) {
    return ApiService.post("Project/InitAndGetWithoutScope", data);
  },
  CreateBankDetails(data: any) {
    return ApiService.post("Project/CreateBankDetails", data);
  },
  Delete(id : number){
    return ApiService.post(`/Project/Delete?id=${id}`, {})
  }
};
export default ProjectService;
