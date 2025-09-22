import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
//组合式
export const useAllDataStore = defineStore('AllData', () => {
    //ref state属性
    //computed getters
    //function actions
    const isCollapse = ref(false)
    return { isCollapse }
})