import axios from 'axios';

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json',
    },
    // thời gian chờ tối đa khi gọi api (ms)
    timeout: 10 * 1000,
});

// thêm token trước khi gọi api

// xử lý lỗi khi có lỗi trả về

export default axiosClient
