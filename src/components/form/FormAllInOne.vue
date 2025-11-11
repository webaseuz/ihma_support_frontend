<script setup lang="ts">
import i18n from "@/app/config/i18n";
import { useAuth } from "@/app/config/store/auth";
import { IModalProps } from "@/models/basic";
import { useErrorToast } from "@/utils/helpers/useErrorToast";
import { notify } from "@kyvg/vue3-notification";
import { ref } from "vue";

interface IProps {
  service: any;
  data: any;
  selectionItems: string[] | number[];
  permission: string;
  selectionItemKey?: string,
}

interface ICustomModalProps extends IModalProps {
  itemPermission: string;
  errText: string;
}

const props = defineProps<IProps>();
const auth = useAuth();
const isModal = ref<boolean>(false);
const { setError } = useErrorToast();
const emits = defineEmits(["getData", "refresh"])

const isModalProps = ref<ICustomModalProps>({
  cb: "",
  id: null,
  title: "",
  itemPermission: "",
  errText: ""
});

const openModal = ({ title, cb, itemPermission, errText }: { title: string; cb: string; itemPermission: string; errText: string }) => {
  isModalProps.value.title = title;
  isModalProps.value.cb = cb;
  isModalProps.value.itemPermission = itemPermission;
  isModalProps.value.errText = errText;
  isModal.value = true;
};

const sentRequest = (cb: string) => {
  for (let index = 0; index < props.data.length; index++) {
    const element = props.data[index];
    // @ts-ignore
    if (!element[isModalProps.value.itemPermission] && props.selectionItems.includes(element[props.selectionItemKey])) {
      notify({
        // @ts-ignore
        text: i18n.global.t(isModalProps.value.errText, {
            action: i18n.global.t(isModalProps.value.title),
            // @ts-ignore
            id: element[props.selectionItemKey]
        }),
        type: "warn"
      });
      return;
    }
  }
  console.log(props.service)

  props.service[cb]({
    ids: props.selectionItems
  })
    .then(() => {
      isModal.value = false;
      notify({
        // @ts-ignore
        text: i18n.global.t("successfullyChanged"),
        type: "success"
      });

      emits('getData')
    })
    .catch((e: any) => {
      setError(e);
    });
};
</script>

<template>
  <div class="mb-2 d-flex flex-wrap justify-end">
    <v-btn
      class="mr-1"
      color="success"
      v-if="auth.can(`${permission}Accept`)"
      @click="
        openModal({
          title: 'Accept',
          cb: 'AcceptAllAtOnce',
          itemPermission: 'canAccept',
          errText: 'all_in_one_err'
        })
      "
    >
      <span v-html="$t(`all_in_one`, { action: $t('Accept') })"></span>
    </v-btn>
    <v-btn
      class="mx-1"
      color="error"
      v-if="auth.can(`${permission}Cancel`)"
      @click="
        openModal({
          title: 'Cancel',
          cb: 'CancelAllAtOnce',
          itemPermission: 'canCancel',
          errText: 'all_in_one_err'
        })
      "
    >
      <span v-html="$t(`all_in_one`, { action: $t('Cancel') })"></span>
    </v-btn>

    <v-dialog v-model="isModal" width="300">
      <v-card class="mx-2 my-2">
        <v-card-title>
          <span v-html="$t(`all_in_one`, { action: $t(`${isModalProps.title}`) })"></span>
        </v-card-title>
        <v-card-text class="py-0"> {{ $t("selectedIds") }}: {{ props.selectionItems?.toString() }} </v-card-text>

        <v-card-actions>
          <v-row>
            <v-col>
              <v-btn color="error" variant="flat" block @click="isModal = false">
                {{ $t("no") }}
              </v-btn>
            </v-col>
            <v-col>
              <v-btn color="success" variant="flat" block @click="sentRequest(isModalProps.cb)">
                {{ $t("yes") }}
              </v-btn>
            </v-col>
          </v-row>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
