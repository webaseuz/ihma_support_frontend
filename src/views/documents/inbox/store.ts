import { defineStore } from 'pinia';

interface IState {
    chatItems: any,
    chatList : any
}


export const useChatStore = defineStore('useChat', {
    state: (): IState => ({
        chatItems: [
            { id: 1, createdAt: '15:00', type: 'text', msg: 'lorem ipsum dolor dhsjdhsj dhjshds' },
            { id: 2, createdAt: '15:00', type: 'text', msg: 'lorem ipsum dolor dhsjdhsj dhjshds', img: 'https://cdn.vuetifyjs.com/images/john.png' }
        ],
        chatList: [
            { prependAvatar: 'https://cdn.vuetifyjs.com/images/john.png', subtitle: 'john@google.com', title: 'John Leider', time: '5 hours' },
            { prependAvatar: 'https://cdn.vuetifyjs.com/images/john.png', subtitle: 'john@google.com', title: 'John Leider', time: '5 hours' },
            { prependAvatar: 'https://cdn.vuetifyjs.com/images/john.png', subtitle: 'john@google.com', title: 'John Leider', time: '5 hours' },
            { prependAvatar: 'https://cdn.vuetifyjs.com/images/john.png', subtitle: 'john@google.com', title: 'John Leider', time: '5 hours' }
        ]
    }),
    getters: {
        getChatItems(): any {
            return this.chatItems
        }
    },
    actions: {
    }
});
