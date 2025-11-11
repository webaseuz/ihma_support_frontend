import ApiService from "../api.service";
const ProductClassifierService = {
  GetList(data: object) {
    return ApiService.post("/ProductClassifier/GetList", data);
  },
  Get(id?: number) {
    if (!!id) {
      return ApiService.get(`/ProductClassifier/Get/${id}`);
    } else {
      return ApiService.get("/ProductClassifier/Get");
    }
  },
  GetAsSelectList(isGroup?: string) {
    if (!!isGroup) {
      return ApiService.get(`/ProductClassifier/GetAsSelectList${isGroup}`);
    } else {
      return ApiService.get("/ProductClassifier/GetAsSelectList");
    }
  },

  Update(data: any) {
    if (!!data.id) {
      return ApiService.post(`/ProductClassifier/Update`, data);
    } else {
      return ApiService.post("/ProductClassifier/Create", data);
    }
  },
};
export default ProductClassifierService;
