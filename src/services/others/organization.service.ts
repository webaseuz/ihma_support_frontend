import ApiService from "../api.service"

const OrganizationService = {
    GetList(data : any) {
        return ApiService.post("/Organization/GetList", data)
    }
}

export default OrganizationService