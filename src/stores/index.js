import { defineStore } from 'pinia'
import { ref, computed, reactive, watch } from 'vue'


//组合式
export const useAllDataStore = defineStore('AllData', () => {
    //ref state属性
    //computed getters
    //function actions
    const currentMenu = ref(null)

    //初始化状态时，从 localStorage 读取数据（核心：刷新后恢复）
    const isCollapse = ref(false)
    const tags = ref([
        {
            path: "/home",
            name: "home",
            label: "首页",
            icon: "home",
        },
    ])

    //tag标签增加
    function selectMenu(val) {
        if (val.name == 'home') {
            currentMenu.value = null
        } else {
            currentMenu.value = val
            //这里添加如果点击的不是home时，先找一下tags中是否存在点击的菜单
            let index = tags.value.findIndex(item => item.name === val.name)
            //如果不存在则添加到tags中(数组增加数据)
            index === -1 ? tags.value.push(val) : ""
        }
    }
    //关闭tag标签
    function updateTags(tag) {
        let index = tags.value.findIndex(item => item.name === tag.name)
        tags.value.splice(index, 1)

    }

    //登录
    const removeRouteList = ref([])
    const menuList = ref([])
    const token = ref("")
    function updateMenuList(val) {
        menuList.value = val
    }

    //动态路由，根据登录的账号区分管理员与普通用户的页面
    function addMenu(router) {
        console.log('addMenu 开始执行');
        const menu = menuList.value

        // 如果没有菜单数据，直接返回
        if (!menu || menu.length === 0) {
            console.log('没有菜单数据，跳过路由添加');
            return;
        }

        //  这是 Vite 提供的 批量导入 API，作用是：一次性导入 ../views 目录下所有 .vue 文件（包括子文件夹中的文件）。
        // ** 表示 "匹配任意层级的文件夹"，*.vue 表示 "匹配所有 .vue 文件"。module是一个对象
        const module = import.meta.glob('../views/**/*.vue')

        //记录所有可借阅的书籍,登录在路由表上
        const routeArr = []//用于存储格式化后的路由配置
        menu.forEach(item => {
            if (item.children) {
                item.children.forEach(val => {
                    let url = `../views/${val.url}.vue`
                    //给子菜单添加 component 属性（对应导入的组件）
                    val.component = module[url]//这里从module通过url取出对应的组件
                })
                routeArr.push(...item.children)
            } else {
                let url = `../views/${item.url}.vue`
                item.component = module[url]
                routeArr.push(item)
            }
        })

        //登录新账号前清除旧动态路由→保留公共路由→登录后添加新动态路由
        let routers = router.getRoutes()
        routers.forEach(item => {
            if (item.name == 'main' || item.name == 'login' || item.name == '404') {
                return
            } else {
                router.removeRoute(item.name)
            }
        })

        //按照表给每个书登记到 "藏书登记册" 中，并发一张退订单（用于退出藏书登记册）
        routeArr.forEach(item => {
            //addRoute方法会返回一个函数，执行这个函数会把这个路由删除
            //这里我们把每一次router.addRoute添加路由的返回值收集起来，放到state中的removeRouteList,
            //addRoute第一个参数要添加子路由的路由name，第二个是一个路由记录
            removeRouteList.value.push(router.addRoute("main", item))
        })

        console.log('动态路由添加完成，共添加', routeArr.length, '个路由');
    }

    //退出登录
    function clean() {
        removeRouteList.value.forEach(item => {
            // console.log(item);
            if (item) item()
                localStorage.removeItem('')

        })
    }


    return { isCollapse,currentMenu, tags, selectMenu, updateTags, menuList, token, updateMenuList, addMenu, clean }
},
    {
        persist: true
    })