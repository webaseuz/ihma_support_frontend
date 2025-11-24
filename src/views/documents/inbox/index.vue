<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue';
import { MoodSmileIcon, PaperclipIcon, SendIcon } from 'vue-tabler-icons';
import ChatContent from './components/ChatContent.vue';
import ChatList from './components/ChatList.vue';

import { useChatStore } from './store';
import SocketService from '@/services/socket.service';
import { AxiosError } from 'axios';

const store = useChatStore()

const box = ref<HTMLElement | null>(null);
const isFullScreen = ref<boolean>(false)
const msg = ref<string>("")
const scrollRef = ref<any>(null)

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
    store.getChatItems.push({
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

const getConnectionToken = async() => {
    try{
        const res = await SocketService.GetConnection()
        if(res){

        }
    }
    catch(e : unknown){
        if(e instanceof AxiosError){

        }
    }
}
onMounted(() => {
    getConnectionToken()
})
</script>

<template>

    <div ref="box">
        <v-card elevation="0">
            <v-responsive class="border rounded"  height="100vh">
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
                            <chat-list></chat-list>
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
                            <v-icon>mdi-dots-vertical</v-icon>
                        </v-btn>
                    </v-app-bar>

                    <v-main style="position: relative;">
                        <v-container>
                            <perfect-scrollbar class="rightpartHeight" ref="scrollRef">
                                <chat-content></chat-content>
                            </perfect-scrollbar>

                            <v-bottom-navigation height="80"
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

.lgScroll {
    height: 500px;
}

.ps {
    overflow-x: hidden !important;
    height: calc(100vh - 200px)
}
</style>
