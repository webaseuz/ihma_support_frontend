<script lang="ts" setup>
import { useChatStore } from '../store';
const store = useChatStore()

</script>
<template>
    <div class="d-flex">
        <div class="w-100">
            <div v-for="chat in store.getChatItems" :key="chat.id" class="px-4 py-2">
                <div v-if="chat.id === 1" class="justify-end d-flex text-end mb-1">
                    <div>
                        <small class="text-medium-emphasis text-subtitle-2" v-if="chat.createdAt">
                            3s ago</small>

                        <v-sheet class="bg-success rounded-md px-3 py-2 mb-1" v-if="chat.type == 'text'">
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
                        <small class="text-medium-emphasis text-subtitle-2 " style="text-align: right;"
                            v-if="chat.createdAt">
                            2s ago
                        </small>

                        <v-sheet class="bg-grey rounded-md px-3 py-2 mb-1" v-if="chat.type == 'text'">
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
</template>