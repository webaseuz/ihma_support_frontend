<script setup lang="ts">
import { AlertCircleIcon, AlertTriangleIcon, CircleCheckIcon } from "vue-tabler-icons";

const animation = {
  enter: {
    opacity: [1, 0],
    translateY: [0, 0]
  },
  leave: {
    opacity: 0,
    translateY: [0, 0]
  }
};

const close = (prop: any) => {
  if (prop.item.type === "error" || prop.item.type === "warning") {
    return;
  }
  prop.close(prop.item.id);
};
</script>

<template>
  <div>
    <notifications position="top center" animation-type="velocity" dangerously-set-inner-html :animation="animation" :closeOnClick="true">
      <template #body="props">
        <div :class="[`my-notification`, props.item.type]" @click="close(props)">
          <div class="icon">
            <AlertCircleIcon v-if="props.item.type == 'error'" />
            <CircleCheckIcon v-if="props.item.type == 'success'" />
            <AlertTriangleIcon v-if="props.item.type == 'warn'" />
          </div>
          <div class="content">
            <p class="title" v-if="props.item.title">
              {{ props.item.title }}
            </p>
            <div v-html="props.item.text" />
          </div>
        </div>
      </template>
    </notifications>
  </div>
</template>

<style lang="scss" scoped>
.my-notification {
  margin-top: 20px;
  padding: 15px 15px 15px 5px;
  font-size: 16px;
  color: #ffffff;
  background: #44a4fc;
  display: flex;
  white-space: pre-wrap;
  .icon {
    display: flex;
    margin-right: 10px;
  }
  &.success {
    background: #68cd86;
  }

  &.warn {
    background: #ffb648;
  }

  &.error {
    background: #e54d42;
  }
}
</style>
