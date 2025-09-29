import request from "../utils/http";

export const LoginAPI = (params) => {
    return request({
        url: '/permission/getMenu',
        method: 'post',
        data: params
    })
}