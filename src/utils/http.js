import axios from 'axios'
import config from '../config';
import { ElMessage } from 'element-plus';

// 创建 axios 实例
const http = axios.create({
    baseURL: config.baseApi,
})
// 添加请求拦截器
http.interceptors.request.use(function (config) {
    // console.log(config);
    
    // 在发送请求之前做些什么
    return config;
}, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
});

// 添加响应拦截器
http.interceptors.response.use((res) => {
    // console.log(res);
    const { code, data, msg = "请求失败" } = res.data
    if (code === 200) {
        // console.log(res);
        return data
    }
    ElMessage.error(msg)
    return Promise.reject(msg);
}, (err) => {
    const errMsg = err.message || '请求失败，请检查网络';
    ElMessage.error(errMsg); // 统一提示网络/HTTP 错误
    return Promise.reject(err);
});

function request(options) {
    // console.log(options);

    options.method = options.method || "get";
    if (options.method.toLowerCase() === "get") {
        options.params = options.data;
        // console.log(options.params)

    }
    //对mock开关做一个处理
    let isMock = config.mock
    if (typeof options.mock !== 'undefined') {
        isMock = options.mock
    }
    //针对环境做一个处理
    if (config.env === 'prod') {
        //不能用mock
        isMock = false;
        http.defaults.baseURL = config.baseApi//实例设置全局默认基地址的正确方式；

    } else {
        http.defaults.baseURL = isMock ? config.mockApi : config.baseApi
    }
    // console.log('最终请求地址:', http.defaults.baseURL + options.url); // 关键：看地址是否正确
    return http(options);
}

export default request