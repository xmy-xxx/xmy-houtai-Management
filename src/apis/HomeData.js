import request from "../utils/http";

export const getHomeDataAPI = () => {
    return request({
        url: '/home/getTableData',
        method: 'get',
        // mock: true
    })
}

export const getCountDataAPI = () => {
    return request({
        url: '/home/getCountData',
        method: 'get',
        // mock: false
    })
}

export const getChartDataAPI = () => {
    return request({
        url: '/home/getChartData',
        method: 'get',
        // mock: false
    })
}