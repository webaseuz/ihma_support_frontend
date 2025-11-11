<script setup lang="ts">
import UiParentCard from "@/components/UiParentCard.vue";
import { IFields, ITableActions } from "@/models/basic";
import { PencilIcon, TrashIcon, XIcon } from "vue-tabler-icons";

interface IProps {
  items: any[];
  fields?: IFields[];
  actions?: ITableActions;
  editIndex?: number;
  tableHeight?: string;
}

withDefaults(defineProps<IProps>(), {
  editIndex: -1,
  tableHeight: "540"
});

const emits = defineEmits<{
  (e: "editTabRow", item: any): void;
  (e: "clearTabRow"): void;
  (e: "deleteTabRow", index: number): void;
  (e: "update:editIndex", index: number): void;
}>();

const getByName = (id: number, list: any[] | undefined, nameTitle?: string, nameValue?: number | string): string | number => {
  if (Array.isArray(list) && nameValue && nameTitle) {
    const obj = list.find((el) => el[nameValue] === id);
    if (!obj) return "";

    return obj[nameTitle];
  }
  return id;
};
</script>

<template>
  <UiParentCard class="mt-4">
    <slot name="card-header"> </slot>
    <slot :editIndex="editIndex"> </slot>
    <v-row>
      <v-card elevation="0" class="border mt-3">
        <v-table fixedHeader :style="`max-height: ${tableHeight}px`">
          <thead>
            <tr>
              <th :rowspan="field.thRowSpan" :colspan="field.thColSpan" :class="field.thClass" v-for="field in fields">
                <slot :name="`header-${field.key}`" :field="field">
                  {{ $t(field.label) }}
                </slot>
              </th>
            </tr>
            <slot name="customFieldsHeader"></slot>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in items"
              :class="item?.memberStatus == 2 ? 'memberStatus2' : item?.memberStatus == 3 ? 'memberStatus3' : 'memberStatus1'"
            >
              <template v-for="(field, _) in fields">
                <slot :name="field.key" :item="item" :index="index" :field="field">
                  <td
                    :rowspan="field.tdRowSpan"
                    :colspan="field.thColSpan"
                    :class="field.tdClass"
                    v-if="!Array.isArray(field.children) && field.key !== 'action'"
                  >
                    {{
                      field.isAmount
                        ? Intl.NumberFormat(undefined, {}).format(item[field.key]) // @ts-ignore
                        : getByName(item[field.key], field.tableList, field.itemName, field.itemNameValue)
                    }}
                  </td>
                  <td
                    v-else-if="Array.isArray(field.children) && field.key !== 'action'"
                    style="background: white !important; padding: 0"
                    v-for="child in field.children"
                    :class="field.tdClass"
                    :colspan="child.tdColSpan"
                  >
                    <div class="d-flex flex-column">
                      <div class="h-100 w-100" v-for="(childItem, childIndex) in item[field.key]" :class="child.tdClass">
                        <slot :name="child.key" :childItem="childItem" :item="item" :childIndex="childIndex" :index="index">
                          {{
                            child.isAmount
                              ? Intl.NumberFormat(undefined, {}).format(childItem[child.key]) // @ts-ignore
                              : getByName(childItem[child.key], child.tableList, child.itemName, child.itemNameValue)
                          }}
                        </slot>
                      </div>
                    </div>
                  </td>
                </slot>
                <td
                  v-if="actions && field.key === 'action'"
                  class="border"
                  :rowspan="field.tdRowSpan"
                  :colspan="field.thColSpan"
                  :class="field.tdClass"
                >
                  <div class="text-center d-flex align-center flex-wrap">
                    <div style="margin-right: 5px" v-if="actions.isEdit">
                      <PencilIcon size="20" style="cursor: pointer" v-if="editIndex !== index" @click="emits('editTabRow', item)" />
                      <XIcon
                        size="20"
                        style="cursor: pointer"
                        v-else
                        @click="
                          () => {
                            emits('clearTabRow');
                            emits('update:editIndex', -1);
                          }
                        "
                      />

                      <v-tooltip v-if="editIndex === -1" activator="parent" location="top">
                        {{ $t("Edit") }}
                      </v-tooltip>
                    </div>
                    <div style="margin-right: 5px" v-if="actions.isDelete && editIndex == -1" :class="item?.memberStatus == 3 ? 'd-none' : null">
                      <TrashIcon size="20" style="cursor: pointer" @click="emits('deleteTabRow', index)" />
                      <v-tooltip activator="parent" location="top">
                        {{ $t("Delete") }}
                      </v-tooltip>
                    </div>
                    <slot name="actions" :item="item" :index="index" :editIndex="editIndex"></slot>
                  </div>
                </td>
              </template>
            </tr>
          </tbody>
        </v-table>
      </v-card>
    </v-row>
  </UiParentCard>
</template>

<style>
.memberStatus2 {
  color: orange;
}
.memberStatus3 {
  color: grey;
}
.memberStatus3:hover {
  cursor: not-allowed;
}
</style>
