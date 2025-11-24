import ApiService from "./api.service";

const SocketService = {
    GetConnection(){
        return ApiService.post('/hubs/notifications/negotiate?negotiateVersion=1', {})
    }
}

export default SocketService