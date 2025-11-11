import { defineStore } from "pinia";
import { AxiosError } from "axios";
import { ISelectList } from "@/models/basic";
import ManualService from "@/services/others/manual.service";
import ProjectService from "@/services/project/project.service";
import ResponsiblePersonService from "@/services/info/ResponsiblePerson.service";
interface state {
  data: any;
  loading: boolean;
  saveLoading: boolean;
  decreeTypeList: ISelectList[];
  expenseCategoryList: ISelectList[];
  responsiblePersonList: any[];
  responsiblePersonList_2: any[];
  expenseFormList: ISelectList[];
}

export const useProject = defineStore("useProject", {
  state: (): state => ({
    data: {
      id: 0,
      docNumber: "",
      code: "",
      budgetAmount: 0,
      expenseFormId: 0,
      title: "",
      expireOn: "",
      responsiblePersonId: 0,
      docOn: "",
      details: "",
      organizationId: 0,
      projectBaseDoc: {
        id: 0,
        decreeNumber: "",
        decreeOn: "",
        decreeName: "",
        decreeTypeId: 0,
        files: []
      },
      projectExpenseCategories: [],
      projectReceivers: [],
      projectAdditionalMembers: [],
      files: [],
      tableId: null
    },
    loading: false,
    saveLoading: false,
    decreeTypeList: [],
    expenseCategoryList: [],
    responsiblePersonList: [],
    responsiblePersonList_2: [],
    expenseFormList: []
  }),
  actions: {
    async setData({ id, err, cb }: { err: (e: AxiosError<unknown>) => void; cb: () => void; id: number }) {
      this.loading = true;
      try {
        const res = await ProjectService.Get(id);
        this.data = res.data;
        this.data.projectExpenseCategories = res.data.projectExpenseCategories ?? [];
        cb();
      } catch (e: unknown) {
        if (e instanceof AxiosError) {
          err(e);
        }
      } finally {
        this.loading = false;
      }
    },
    saveData({ cb, err }: { cb: () => void; err: (e: any) => void }) {
      this.saveLoading = true;
      ProjectService.Update(this.data)
        .then(() => {
          cb();
        })
        .catch((e) => {
          err(e);
        })
        .finally(() => {
          this.saveLoading = false;
        });
    },

    setDecreeType() {
      ManualService.DecreeTypeSelectList().then((res) => {
        this.decreeTypeList = res.data;
      });
    },
    setExpenseCategory() {
      ManualService.ExpenseCategorySelectList().then((res) => {
        this.expenseCategoryList = res.data;
      });
    },
    setResponsiblePerson() {
      ResponsiblePersonService.GetAsSelectList().then((res) => {
        this.responsiblePersonList = [];
        res.data.forEach((e: any) => {
          this.responsiblePersonList.push({
            responsiblePerson: e.responsiblePerson + " (" + e.positionType + ")",
            positionType: "Директор ўринбосари",
            value: e.value
          });
          if (this.data.responsiblePersonId != e.value) {
            this.responsiblePersonList_2.push({
              responsiblePerson: e.responsiblePerson + " (" + e.positionType + ")",
              positionType: "Директор ўринбосари",
              value: e.value
            });
          }
        });
      });
    },
    setExpenseForm() {
      ManualService.ExpenseFormSelectList().then((res) => {
        this.expenseFormList = res.data;
      });
    }
  }
});
