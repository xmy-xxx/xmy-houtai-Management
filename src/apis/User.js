import request from "../utils/http";

export const getUserAPI = (data) => {
    return request({
        url: '/user/getUserData',
        method: 'post',
        data
        // mock: true
    })
}

export const deleteUserAPI = (params) => {
    return request({
        url: '/user/deleteUser',
        method: 'get',
        params
    })
}