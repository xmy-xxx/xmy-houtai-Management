import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
//组合式
export const useAllDataStore = defineStore('AllData', () => {
    //ref state属性
    //computed getters
    //function actions
    const currentMenu = ref(null)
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
    function updateTags(tag){
        let index=tags.value.findIndex(item => item.name === tag.name)
        tags.value.splice(index,1)
        
    }

    return { isCollapse, tags, selectMenu ,updateTags}
})