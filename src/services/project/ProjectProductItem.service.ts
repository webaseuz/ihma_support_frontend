import ApiService from "../api.service";
const ProjectProductItemService = {
  GetList(data: object) {
    return ApiService.post("/ProjectProductItem/GetList", data);
  },
  Get(id?: number) {
    if (!!id) {
      return ApiService.get(`/ProjectProductItem/Get/${id}`);
    } else {
      return ApiService.get("/ProjectProductItem/Get");
    }
  },
  Update(data: any) {
    if (!!data.id) {
      return ApiService.post(`/ProjectProductItem/Update`, data);
    } else {
      return ApiService.post("/ProjectProductItem/Create", data);
    }
  },
  Delete(id : number){
    return ApiService.post(`/ProjectProductItem/Delete?id=${id}`, {})
  }
};
export default ProjectProductItemService;
