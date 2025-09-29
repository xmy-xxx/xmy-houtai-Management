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

3.URL()对象
URL() 构造函数返回一个新创建的 URL 对象，该对象表示由参数定义的 URL。有两种写法：
new URL(url)
new URL(url, base)
参数：
url：相对路径或绝对路径
base：使用相对路径时，必须有基准地址
import.meta.url始终表示 “当前模块文件自身的 URL 路径,每个 .vue 组件文件、.js 模块文件都是一个独立的 “模块”。

4.:deep(选择器)
是 Vue 3 中用于 穿透组件样式作用域 的特殊语法，主要解决在使用 <style scoped> 时，无法修改子组件（或第三方组件库如 Element Plus）内部样式的问题。

5.axios 请求配合 mock 拦截的核心目的，就是在无真实后端接口或接口未开发完成时，通过制造符合接口格式的假数据，让前端项目能正常发起请求、接收响应并渲染页面，从而不依赖后端进度，独立完成开发与调试。

Mock.mock() 是 Mock.js 的 “万能工具”—— 既能 “造数据”，又能 “拦请求并返回数据”，具体功能由传入的参数决定。你的代码中用它来 “造数据”，是为后续的 “拦请求” 做准备。
Mock.mock(数据模板):	按模板生成随机数据，用于准备数据源
Mock.mock(URL, 方法, 数据模板):	拦截匹配的请求，返回模板生成的数据



6.为什么需要 config 文件夹？
集中管理：所有配置项放在一处，修改时无需全局搜索代码。
环境隔离：通过环境变量自动切换配置，避免开发 / 生产环境混淆。
语义清晰：业务代码中引用 API.user.list 比直接写 /user/list 更易读，降低维护成本。

7.element Plus中表格的处理
**el-table 处理行：内部自动遍历，用户无需手动 v-for
el-table 通过 :data 接收数组数据源后，内部会自动循环这个数组，每循环一次就生成一行（<tr>），并将当前行的数据（数组中的一个对象）传递给该行的所有列。
对用户来说，你只需要提供数据源（tableData），不需要写 v-for="row in tableData" 这种手动遍历代码 ——el-table 已经帮你做了。

**el-table-column 处理列：动态列需要手动 v-for 定义，但列内容会被自动复用在每一行

8.动态路由
router.addRoute() 本身是 “添加路由” 的函数（核心功能是往路由表中注册新路由），而它的 返回值是一个 “移除该路由” 的函数（附加功能，用于后续清理）。这两者不矛盾 —— 就像 “你在图书馆登记新书时，工作人员会同时给你一张‘退订单’，需要时可以用这张单子把书从登记册中删除”。
// 1. 调用 addRoute 添加路由（核心操作：添加）
const removeUserRoute = router.addRoute("main", { 
  path: '/user', 
  component: User 
});

// 此时 /user 路由已被添加到路由表，可正常访问
router.push('/user'); // 成功跳转

// 2. 执行返回的函数（移除刚刚添加的路由）
removeUserRoute(); // 调用后，/user 路由从路由表中被删除

// 此时再访问会失败（路由已被移除）
router.push('/user'); // 跳转失败，通常到404