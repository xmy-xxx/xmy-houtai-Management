import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    hmr: true, // 显式开启 HMR（默认就是 true，无需额外配置，除非被改为 false）
    open: true, // 可选：启动后自动打开浏览器
  },
  resolve: {
    alias: [
      {
        find: '@', replacement: "/src"
      }
    ]
  }
})
