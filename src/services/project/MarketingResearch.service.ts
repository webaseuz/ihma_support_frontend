import ApiService from "../api.service";
const MarketingResearchService = {
  GetList(data: object) {
    return ApiService.post("/MarketingResearch/GetList", data);
  },
  Get(id?: number) {
    if (!!id) {
      return ApiService.get(`/MarketingResearch/Get/${id}`);
    } else {
      return ApiService.get("/MarketingResearch/Get");
    }
  },
  Update(data: any) {
    if (!!data.id) {
      return ApiService.post(`/MarketingResearch/Update`, data);
    } else {
      return ApiService.post("/MarketingResearch/Create", data);
    }
  },
  // CommercialOfferFiles
  UploadCommercialOfferFiles(data: any) {
    return ApiService.post(`/MarketingResearch/UploadCommercialOfferFiles`, data);
  },
  DownloadCommercialOfferFile(id: string) {
    return ApiService.print(`/MarketingResearch/DownloadCommercialOfferFile/${id}`);
  },
  DeleteCommercialOfferFile(id: string) {
    return ApiService.post(`/MarketingResearch/DeleteCommercialOfferFile/${id}`, {});
  },

  // ExpertiseConclusion
  UploadExpertiseConclusionFiles(data: any) {
    return ApiService.post(`/MarketingResearch/UploadExpertiseConclusionFiles`, data);
  },
  DownloadExpertiseConclusionFile(id: string) {
    return ApiService.print(`/MarketingResearch/DownloadExpertiseConclusionFile/${id}`);
  },
  DeleteExpertiseConclusionFile(id: string) {
    return ApiService.post(`/MarketingResearch/DeleteExpertiseConclusionFile/${id}`, {});
  },

  // OpenSources

  UploadOpenSourceFiles(data: any) {
    return ApiService.post(`/MarketingResearch/UploadOpenSourceFiles`, data);
  },
  DownloadOpenSourceFile(id: string) {
    return ApiService.print(`/MarketingResearch/DownloadOpenSourceFile/${id}`);
  },
  DeleteOpenSourceFile(id: string) {
    return ApiService.post(`/MarketingResearch/DeleteOpenSourceFile/${id}`, {});
  },
  Delete(id : number){
    return ApiService.post(`/MarketingResearch/Delete?id=${id}`, {})
  }
};
export default MarketingResearchService;
