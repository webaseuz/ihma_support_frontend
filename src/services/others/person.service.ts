import ApiService from "../api.service";
const PersonService = {
    GetByPassportData(data:object){
        return ApiService.post(`/Person/GetByPassportData`,data)
    },
    GetPhoto(id:any){
        return ApiService.get(`/Person/GetPhoto/${id}`)
    },
    GetPhotoFromGSP(id:any){
        return ApiService.get(`/Person/GetPhotoFromGSP/${id}`)
    },
}
export default PersonService