import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoint';

const loginApi = {
    // credentials = { key: value} <=> request body trong controller
    login(credentials) {
        // post cần (endpoint, và request body)
        // axiosClient.post("http://localhost:8080/login", {email: "admin@gmail.com", password: "123"})
        return axiosClient.post(ENDPOINTS.login, credentials);
    },
};

export default loginApi;
