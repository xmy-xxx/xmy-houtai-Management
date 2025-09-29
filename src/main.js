import { createApp } from 'vue'
//引用初始化样式
import '@/assets/less/index.less'
import router from './router'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import './mock/mock'
import { useAllDataStore } from './stores'

const app = createApp(App)
const pinia = createPinia()

pinia.use(piniaPluginPersistedstate)
app.use(pinia)
const AllDataStore = useAllDataStore()
function isRoute(to) {
    return router.getRoutes().filter(item => item.path === to.path).length > 0
}

router.beforeEach((to, from) => {
    //如果要跳转的不是login,且token不存在(可以通过不存在token判断出用户未登录)
    if (to.path !== '/login' && !AllDataStore.token) {
        //跳转到login
        return { name: 'login' }
    }
    //如果路由记录不存在
    if (!isRoute(to)) {
        //跳转到404界面
        return { name: "404" }
    }
})

app.use(ElementPlus)

app.use(router).mount('#app')


for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}