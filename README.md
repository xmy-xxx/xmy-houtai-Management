# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

知识点：
1.路由懒加载
import("@/views/Main.vue") 是 ES6 的动态导入语法，它会返回一个 Promise，在需要时才会加载对应的组件文件（.vue）。
带来的好处：
首屏加载速度更快：只加载当前需要的组件，减少初始加载的文件体积。
按需加载：用户访问哪个路由，才加载对应的组件，节省带宽和资源。

2.图标用动态组件渲染
在 Element Plus 中遍历图标时，不需要完全放弃 <el-icon>，而是可以结合 动态组件 来实现，核心是通过 :is 属性动态渲染不同的图标组件。
动态组件 :is：
<component :is="item.icon" /> 会根据 item.icon 的值动态渲染对应的图标组件，等价于直接写 <House />、<User /> 等。