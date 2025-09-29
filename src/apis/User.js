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
        data: params
    })
}

export const addUserAPI = (params) => {
    return request({
        url: '/user/addUser',
        method: 'post',
        data: params
    })
}

export const editUserAPI = (params) => {
    return request({
        url: '/user/editUser',
        method: 'post',
        data: params
    })
}

