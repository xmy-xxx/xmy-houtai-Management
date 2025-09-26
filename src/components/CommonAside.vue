<template>
	<el-aside :width="width">
		<el-menu
			text-color="#fff"
			background-color="#545c64"
			:collapse="isCollapse"
			:collapse-transition="false"
			:default-active="activeMenu"
		>
			<h3 v-show="!isCollapse">通用后台管理系统</h3>
			<h3 v-show="isCollapse">后台</h3>
			<el-menu-item
				v-for="item in noChildren"
				:index="item.path"
				:key="item.path"
				@click="handleMenu(item)"
				
			>
				<el-icon>
					<!-- 关键：通过 :is 动态渲染图标组件 -->
					<component :is="item.icon" />
				</el-icon>
				<span>{{ item.label }}</span>
			</el-menu-item>
			<el-sub-menu
				index="1"
				v-for="item in hasChildren"
				:index="item.path"
				:key="item.path"
			>
				<template #title>
					<el-icon><component :is="item.icon" /></el-icon>
					<span>{{ item.label }}</span>
				</template>
				<el-menu-item-group>
					<el-menu-item
						v-for="subItem in item.children"
						:index="subItem.path"
						:key="subItem.path"
						@click="handleMenu(subItem)"
					>
						<el-icon><component :is="subItem.icon" /></el-icon>
						<span>{{ subItem.label }}</span>
					</el-menu-item>
				</el-menu-item-group>
			</el-sub-menu>
		</el-menu>
	</el-aside>
</template>


<script setup>
import { useAllDataStore } from "@/stores";
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
const router = useRouter();
const route = useRoute();
const AllDataStore = useAllDataStore();
const isCollapse = computed(() => AllDataStore.isCollapse);
const width = computed(() => (isCollapse.value ? "64px" : "180px"));
const activeMenu = computed(() => route.path);

const list = ref([
	{
		path: "/home",
		name: "home",
		label: "首页",
		icon: "house",
		url: "Home",
	},
	{
		path: "/mall",
		name: "mall",
		label: "商品管理",
		icon: "video-play",
		url: "Mall",
	},
	{
		path: "/user",
		name: "user",
		label: "用户管理",
		icon: "user",
		url: "User",
	},
	{
		path: "other",
		label: "其他",
		icon: "location",
		children: [
			{
				path: "/page1",
				name: "page1",
				label: "页面1",
				icon: "setting",
				url: "Page1",
			},
			{
				path: "/page2",
				name: "page2",
				label: "页面2",
				icon: "setting",
				url: "Page2",
			},
		],
	},
]);

const noChildren = computed(() => list.value.filter((item) => !item.children));
const hasChildren = computed(() => list.value.filter((item) => item.children));
//菜单路由跳转
const handleMenu = (item) => {
	router.push(item.path);
	AllDataStore.selectMenu(item)
};
</script>

<style lang="less">
.el-menu {
	border-right: none;
	h3 {
		line-height: 48px;
		color: #fff;
		text-align: center;
	}
}
.el-aside {
	background-color: #545c64;
}
</style>