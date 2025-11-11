import ApiService from "../api.service";
const TextAppErrorService = {
  Create(data: any) {
    return ApiService.post("/TextAppError/Create", data);
  },
  Clear() {
    return ApiService.post("/TextAppError/Clear", {});
  },
};
export default TextAppErrorService;
