import http from "../utils/request";

export const getHomeDataAPI=()=>{
    return http({
        url:'/home/getChartData',
        method:'get'
    })
}