<script lang="ts" setup>
import { ref } from 'vue';
import { useChatStore } from '../store';

const store = useChatStore()
const activeChat = ref<number>(-1)
</script>
<template>
    <v-list>
        <!---Single Item-->
        <v-list-item :value="index" color="primary" class="text-no-wrap chatItem" v-for="(chat, index) in store.chatList"
            :key="index" lines="two" :active="activeChat === index" @click="activeChat = index">
            <!---Avatar-->
            <template v-slot:prepend>

                <v-badge location="bottom right" dot color="success">
                    <v-avatar>
                        <img :src="chat.prependAvatar" alt="pro" width="50" />
                    </v-avatar>
                </v-badge>
            </template>
            <!---Name-->
            <v-list-item-title class="text-subtitle-1 textPrimary w-100 font-weight-medium">{{
                chat.title
            }}</v-list-item-title>
            <!---Subtitle-->
            <v-sheet v-if="chat.subtitle.slice(-1)[0] == 'img'">
                <small class="textPrimary text-subtitle-2">Sent a Photo</small>
            </v-sheet>
            <div class="text-subtitle-2 textPrimary mt-1 text-truncate w-100" v-else>
                {{ chat.subtitle }}
            </div>
            <!---Last seen--->
            <template v-slot:append>
                <div class="d-flex flex-column text-right w-25">
                    <small class="textPrimary text-subtitle-2">
                        3 days ago
                    </small>
                </div>
            </template>
        </v-list-item>
    </v-list>
</template>
<style scoped lang="scss">
.chatItem {
    padding: 16px 24px !important;
    border-bottom: 1px solid rgb(var(--v-theme-inputBorder), 0.1);
}
</style>