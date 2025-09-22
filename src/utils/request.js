import axios from 'axios'
import { ElMessage } from 'element-plus';

// 创建 axios 实例
const http = axios.create()
// 添加请求拦截器
http.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    return config;
}, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
});

// 添加响应拦截器
http.interceptors.response.use((res) => {
    const { code, data, msg = "请求失败" } = res.data
    if (code === 200) {
        return data
    }
    ElMessage.error(msg)
    return Promise.reject(msg); 
}, (err) => {
    const errMsg = err.message || '请求失败，请检查网络';
    ElMessage.error(errMsg); // 统一提示网络/HTTP 错误
    return Promise.reject(err);
});

export default http