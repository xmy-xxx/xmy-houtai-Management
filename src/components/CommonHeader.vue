<template>
	<div class="header">
		<div class="l-content">
			<el-button icon="menu" size="small" @click="handleCollapse"></el-button>
			<el-breadcrumb separator="/" class="bread">
				<el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
				<el-breadcrumb-item v-if="current" :to="current.path">{{
					current.label
				}}</el-breadcrumb-item>
			</el-breadcrumb>
		</div>
		<div class="r-content">
			<el-dropdown>
				<span class="el-dropdown-link">
					<img :src="getImgUrl('user')" class="user" />
				</span>
				<template #dropdown>
					<el-dropdown-menu>
						<el-dropdown-item>个人中心</el-dropdown-item>
						<el-dropdown-item @click="handleLoginOut">退出</el-dropdown-item>
					</el-dropdown-menu>
				</template>
			</el-dropdown>
		</div>
	</div>
</template>


<script setup>
import { ref, computed } from "vue";
import { useAllDataStore } from "@/stores";
import { useRouter } from "vue-router";
const AllDataStore = useAllDataStore();
const router = useRouter();
const getImgUrl = (user) => {
	return new URL(`../assets/images/${user}.png`, import.meta.url).href;
};
const handleLoginOut = () => {
	//执行重置方法
	AllDataStore.clean();
	router.push("/login");
};

const handleCollapse = () => {
	AllDataStore.isCollapse = !AllDataStore.isCollapse;
};

const current = computed(() => AllDataStore.currentMenu);
</script>

<style lang="less" scoped>
.header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	width: 100%;
	height: 100%;
	background-color: #333;
}
.el-button {
	width: 20px;
	height: 20px;
}
.l-content {
	display: flex;
	align-items: center;
	.el-button {
		margin-right: 20px;
	}
}
.r-content {
	.user {
		width: 40px;
		height: 40px;
		border-radius: 50%;
	}
}
:deep(.el-breadcrumb span) {
	color: #fff !important;
	cursor: pointer !important;
}
</style>