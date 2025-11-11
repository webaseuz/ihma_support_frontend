import ApiService from "../api.service";

const ManualService = {
  PositionTypeSelectList() {
    return ApiService.get("/Manual/PositionTypeSelectList");
  },
  DecreeTypeSelectList() {
    return ApiService.get("/Manual/DecreeTypeSelectList");
  },
  ExpenseCategorySelectList() {
    return ApiService.get("/Manual/ExpenseCategorySelectList");
  },
  ExpenseFormSelectList() {
    return ApiService.get("/Manual/ExpenseFormSelectList");
  },
  PurchaseTypeSelectList() {
    return ApiService.get("/Manual/PurchaseTypeSelectList");
  },
  SourceTypeSelectList() {
    return ApiService.get("/Manual/SourceTypeSelectList");
  }
};
export default ManualService;
