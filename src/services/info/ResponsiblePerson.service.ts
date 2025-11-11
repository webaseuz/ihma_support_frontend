import ApiService from "../api.service";
const ResponsiblePersonService = {
  GetList(data: object) {
    return ApiService.post("/ResponsiblePerson/GetList", data);
  },
  Get(id?: number) {
    if (!!id) {
      return ApiService.get(`/ResponsiblePerson/Get/${id}`);
    } else {
      return ApiService.get("/ResponsiblePerson/Get");
    }
  },
  GetAsSelectList(id?: number) {
    if (!!id) {
      return ApiService.get(`/ResponsiblePerson/GetAsSelectList/?positionTypeId=${id}`);
    } else {
      return ApiService.get("/ResponsiblePerson/GetAsSelectList");
    }
  },

  Update(data: any) {
    if (!!data.id) {
      return ApiService.post(`/ResponsiblePerson/Update`, data);
    } else {
      return ApiService.post("/ResponsiblePerson/Create", data);
    }
  },
};
export default ResponsiblePersonService;
