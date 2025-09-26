import { createRouter, createWebHashHistory } from "vue-router";

//制定路由规则

const router = createRouter({
    //设置路由的模式
    history: createWebHashHistory(),
    routes: [
        {
            path: '/',
            name: 'main',
            component: () => import("@/views/Main.vue"),
            children:[
                {
                    path:'home',
                    name:"home",
                    component:()=>import('@/views/Home.vue')
                },
                {
                    path:'user',
                    name:'user',
                    component:()=>import('@/views/User.vue')

                },
                {
                    path:'mall',
                    name:'mall',
                    component:()=>import('@/views/Mall.vue')

                }
            ]
        }
    ]


})



export default router