import { createRouter, createWebHashHistory } from "vue-router";
import { useAllDataStore } from "@/stores";

//制定路由规则

const router = createRouter({
    //设置路由的模式
    history: createWebHashHistory(),
    routes: [
        //"应用初始化时的静态配置,作用是定义基础路由结构
        {
            path: '/',
            name: 'main',
            component: () => import("@/views/Main.vue"),
            children: []
        },
        {
            path: '/login',
            name: 'login',
            component: () => import("@/views/Login.vue"),
        },
        {
            path: '/404',
            name: '404',
            component: () => import('@/views/404.vue')
        }
    ]

})
export default router