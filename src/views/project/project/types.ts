export interface Idata {
  id: number;
  docNumber: string;
  code: string;
  budgetAmount: number;
  expenseFormId: number;
  title: string;
  expireOn: string;
  responsiblePersonId: number;
  docOn: string;
  details: string;
  organizationId: number;
  projectBaseDoc: ProjectBaseDoc;
  projectExpenseCategories: ProjectExpenseCategory[];
  projectReceivers: ProjectReceiver[];
  projectAdditionalMembers: ProjectAdditionalMember[];
  files: File2[];
  tableId: number | null
}

interface ProjectBaseDoc {
  push(value: any): unknown;
  indexOf(item: any): number;
  splice(index: number, arg1: number): unknown;
  id: number;
  decreeNumber: string;
  decreeOn: string;
  decreeName: string;
  decreeTypeId: number;
  files: File[];
}

interface File {
  id: string;
  columnName: string;
  fileConfigId: number;
}

interface ProjectExpenseCategory {
  id: number;
  expenseCategoryId: number;
}

interface ProjectReceiver {
  id: number;
  receiverName: string;
  receiverInn: string;
  receiverSettlementAccount: string;
  regionId: number;
  districtId: number;
}

interface ProjectAdditionalMember {
  id: number;
  responsiblePersonId: number;
}

interface File2 {
  id: string;
  columnName: string;
  fileConfigId: number;
}
