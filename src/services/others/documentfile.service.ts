import ApiService from "../api.service";

const DocumentFileService = {
  UploadFile(tableId: number | null | undefined, data: any) {
    return ApiService.post(`/DocumentFile/UploadFile/${tableId}`, data);
  },
  DownloadFile(fileId: any, tableId: any, documentId: any) {
    return ApiService.print(`/DocumentFile/DownloadFile/${fileId}/${tableId}/${documentId}`);
  },
  DownloadFileSecond(fileId: any, tableId: any, documentId: any) {
    return ApiService.print(`/DocumentFile/DownloadFileSecond/${fileId}/${tableId}/${documentId}`);
  },
  DeleteFile(fileId: string | undefined, tableId: number | undefined) {
    return ApiService.post(`/DocumentFile/DeleteFile/${fileId}/${tableId}`);
  }
};
export default DocumentFileService;
