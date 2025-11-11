import ApiService from "../api.service";
const ProjectBaseDocService = {
  GetList(data: object) {
    return ApiService.post("/ProjectBaseDoc/GetList", data);
  },
  Get(id?: number) {
    if (!!id) {
      return ApiService.get(`/ProjectBaseDoc/Get/${id}`);
    } else {
      return ApiService.get("/ProjectBaseDoc/Get");
    }
  },
  Update(data: any) {
    if (!!data.id) {
      return ApiService.post(`/ProjectBaseDoc/Update`, data);
    } else {
      return ApiService.post("/ProjectBaseDoc/Create", data);
    }
  },
  Delete(id : number){
    return ApiService.post(`/ProjectBaseDoc/Delete?id=${id}`, {})
  }
};
export default ProjectBaseDocService;
