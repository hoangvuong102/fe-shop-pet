import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoint';

const productApi = {
    getAllProduct(){
        return axiosClient.get(ENDPOINTS.product);
    }
}

export default productApi;