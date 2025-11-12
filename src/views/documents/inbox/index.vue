<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue';
import { MoodSmileIcon, PaperclipIcon, SendIcon } from 'vue-tabler-icons';

const activeChat = ref<number>(-1)
const box = ref<HTMLElement | null>(null);
const isFullScreen = ref<boolean>(false)
const msg = ref<string>("")
const scrollRef = ref<any>(null)

const chats = ref([
    { prependAvatar: 'https://cdn.vuetifyjs.com/images/john.png', subtitle: 'john@google.com', title: 'John Leider', time: '5 hours' },
    { prependAvatar: 'https://cdn.vuetifyjs.com/images/john.png', subtitle: 'john@google.com', title: 'John Leider', time: '5 hours' },
    { prependAvatar: 'https://cdn.vuetifyjs.com/images/john.png', subtitle: 'john@google.com', title: 'John Leider', time: '5 hours' },
    { prependAvatar: 'https://cdn.vuetifyjs.com/images/john.png', subtitle: 'john@google.com', title: 'John Leider', time: '5 hours' }
])

const chatItems = ref([
    { id: 1, createdAt: '15:00', type: 'text', msg: 'lorem ipsum dolor dhsjdhsj dhjshds' },
    { id: 2, createdAt: '15:00', type: 'text', msg: 'lorem ipsum dolor dhsjdhsj dhjshds', img: 'https://cdn.vuetifyjs.com/images/john.png' }
])

const toggleFullscreen = () => {
    const el = box.value;
    if (!el) return;

    if (!document.fullscreenElement) {
        isFullScreen.value = true
        el.requestFullscreen();
    } else {
        document.exitFullscreen();
        isFullScreen.value = false
    }
};

const sendMsg = async () => {
    chatItems.value.push({
        id: 1, createdAt: '15:00', type: 'text', msg: msg.value
    })
    msg.value = ""
    await nextTick()
    scrollToBottom()
}
const scrollToBottom = () => {
    
    const el = scrollRef.value?.$el
    if (el){
        el.scrollTop = el.scrollHeight
    } 
}
// onMounted(async () => {
//   await nextTick()
//   scrollToBottom()
// })
</script>

<template>

    <div ref="box">
        <v-card elevation="0">
            <v-responsive class="border rounded" max-height="100vh" height="100%">
                <v-app>
                    <v-navigation-drawer style="border-right: 1px solid #ddd;" width="350">
                        <v-toolbar color="light" style="border-bottom: 1px solid #ddd;">
                            <v-list lines="two" width="100%">
                                <v-list-item prepend-avatar="https://cdn.vuetifyjs.com/images/john.png"
                                    subtitle="john@google.com" title="John Leider">
                                    <template v-slot:append>
                                        <v-btn icon="mdi-dots-horizontal" size="small" variant="text"></v-btn>
                                    </template>
                                </v-list-item>
                            </v-list>
                        </v-toolbar>
                        <perfect-scrollbar class="lgScroll">
                            <v-list>
                                <!---Single Item-->
                                <v-list-item :value="index" color="primary" class="text-no-wrap chatItem"
                                    v-for="(chat, index) in chats" :key="index" lines="two"
                                    :active="activeChat === index" @click="activeChat = index">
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
                        </perfect-scrollbar>
                    </v-navigation-drawer>

                    <v-app-bar elevation="0" style="border-bottom: 1px solid #ddd;">
                        <v-list lines="two" width="100%">
                            <v-list-item prepend-avatar="https://cdn.vuetifyjs.com/images/john.png" subtitle="online"
                                title="John Leider">
                            </v-list-item>
                        </v-list>
                        <v-btn icon @click="toggleFullscreen">
                            <v-icon>{{ isFullScreen ? 'mdi-fullscreen-exit' : 'mdi-fullscreen' }}</v-icon>
                        </v-btn>

                        <v-btn icon>
                            <v-icon>mdi-heart</v-icon>
                        </v-btn>

                        <v-btn icon>
                            <v-icon>mdi-dots-vertical</v-icon>
                        </v-btn>
                    </v-app-bar>

                    <v-main style="position: relative;">
                        <v-container>
                            <perfect-scrollbar class="rightpartHeight" ref="scrollRef">
                                <div class="d-flex">
                                    <div class="w-100">
                                        <div v-for="chat in chatItems" :key="chat.id" class="pa-5">
                                            <div v-if="chat.id === 1" class="justify-end d-flex text-end mb-1">
                                                <div>
                                                    <small class="text-medium-emphasis text-subtitle-2"
                                                        v-if="chat.createdAt">
                                                        3s ago</small>

                                                    <v-sheet class="bg-success rounded-md px-3 py-2 mb-1"
                                                        v-if="chat.type == 'text'">
                                                        <p class="text-body-1">{{ chat.msg }}</p>
                                                    </v-sheet>
                                                    <v-sheet v-if="chat.type == 'img'" class="mb-1">
                                                        <img :src="chat.msg" class="rounded-md" alt="pro" width="250" />
                                                    </v-sheet>
                                                </div>
                                            </div>
                                            <div v-else class="d-flex  gap-3 mb-1" style="align-items: center;">
                                                <!---User Avatar-->
                                                <v-avatar>
                                                    <img :src="chat.img" alt="pro" width="40" />
                                                </v-avatar>
                                                <div>
                                                    <small class="text-medium-emphasis text-subtitle-2 "
                                                        style="text-align: right;" v-if="chat.createdAt">
                                                        2s ago
                                                    </small>

                                                    <v-sheet class="bg-grey rounded-md px-3 py-2 mb-1"
                                                        v-if="chat.type == 'text'">
                                                        <p class="text-body-1">{{ chat.msg }}</p>
                                                    </v-sheet>
                                                    <v-sheet v-if="chat.type == 'img'" class="mb-1">
                                                        <img :src="chat.msg" class="rounded-md" alt="pro" width="250" />
                                                    </v-sheet>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </perfect-scrollbar>

                            <v-bottom-navigation height="100"
                                style="position: absolute;bottom: 0;right: 0;z-index: 100;">
                                <form class="d-flex align-center px-4" style="width: 100%;" @submit.prevent="sendMsg">
                                    <v-btn icon variant="text" class="text-medium-emphasis">
                                        <MoodSmileIcon size="24" />
                                    </v-btn>

                                    <v-text-field variant="solo" hide-details v-model="msg" color="primary"
                                        class="shadow-none" density="compact"
                                        placeholder="Type a Message"></v-text-field>
                                    <v-btn icon variant="text" type="submit" class="text-medium-emphasis"
                                        :disabled="!msg">
                                        <SendIcon size="20" />
                                    </v-btn>

                                    <v-btn icon variant="text" class="text-medium-emphasis">
                                        <PaperclipIcon size="20" />
                                    </v-btn>
                                </form>
                            </v-bottom-navigation>
                            <!-- <div style="position: absolute;bottom: 0;left : 0; width : 100%; height: 120px;">
                                
                            </div> -->

                        </v-container>
                    </v-main>
                </v-app>
            </v-responsive>
        </v-card>
    </div>
</template>

<style scoped lang="scss">
@media (max-width: 1279px) {
    .v-card {
        position: unset;
    }
}

.chatItem {
    padding: 16px 24px !important;
    border-bottom: 1px solid rgb(var(--v-theme-inputBorder), 0.1);
}

.badg-dot {
    right: -2px;
    position: relative;
    bottom: -12px;
}

.lgScroll {
    height: 500px;
}

.ps {
    overflow-x: hidden !important;
    height: calc(100vh - 200px)
}
</style>
