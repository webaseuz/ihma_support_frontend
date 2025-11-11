export interface IData {
  tableId: number;
  statusId: number;
  status: string | null;
  files: IFile[];
  organizationId: number;
  canView: boolean;
  canEdit: boolean;
  id: number;
  message: string | null;
  docNumber: string | null;
  docOn: string;
  decreeNumber: string | null;
  decreeOn: string;
  decreeName: string | null;
  decreeTypeId: number;
  details: string | null;
}
export interface IFile {
  id: string;
  columnName: string;
  fileConfigId: number;
  fileName: string;
}
