import { Ref } from "vue";
import { Density } from "./vuetifyTypes";
import { VBtn, VCheckboxTypes, VFormInputTypes, VFormSelectTypes } from "./vuetify-components";
import { IFields } from "../basic";

export interface IToggleIconButtons {
  label?: string;
  divided?: boolean;
  tabs?: FormBtn[];
  modelValue?: any;
  mandatory?: boolean;
  color?: string;
}

export interface FormBtn extends VBtn {
  label?: string;
  icon?: any;
  visible?: any;
  key?: any;
}

export interface ITable {
  fields: IFields[];
  filter?: any;
  customInterface?: unknown;
  service?: any;
  routerName?: string;
  permission?: string;
  hasPagination?: boolean;
  manualRefresh?: boolean;
  apiName?: string;
  tableHeight?: string;
  resData?: string;
  density?: Density;
  fixedHeader?: boolean;
  fixedFooter?: boolean;
  tableSelection?: boolean;
  hover?: boolean;
  tableClass?: string;
  selectionItemKey?: string;
  tableRef?: Ref;
  isDanger?: boolean;
  identifier?: boolean;
  appendAction?: boolean;
  prependAction?: boolean;
  params?: object;
  removeKeys?: string[];
  defaultQuery?: object
  cursor?: boolean
}

export interface CheckboxTypes extends VCheckboxTypes {
  required?: boolean;
  type?: "checkbox" | "radio";
  group?: boolean;
}

export interface FormInputTypes extends VFormInputTypes {
  required?: boolean;
}

export interface FormSelectTypes extends VFormSelectTypes {
  required?: boolean;
}
