import ApiService from '../api.service'
const PomClassificatorService = {
    AsSelectList(){
        return ApiService.get(`PomClassificator/AsSelectList`)
    }
}
export default PomClassificatorService