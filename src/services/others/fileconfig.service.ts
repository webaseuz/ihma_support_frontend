import ApiService from '../api.service'
const FileConfigService = {
    FileConfig(data:any){
        return ApiService.post(`/FileConfig`,data)
    }
}
export default FileConfigService