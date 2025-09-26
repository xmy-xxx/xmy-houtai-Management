<template>
	<div class="common-layout">
		<el-container class="lay-container">
			<!-- 左侧自定义组件导航栏 -->
			<CommontAside></CommontAside>
			<!-- 右侧（头部加主要） -->
			<el-container>
				<el-header class="el-header">
					<!-- 自定义组件头部 -->
					<CommontHeader></CommontHeader>
				</el-header>
				<CommonTab></CommonTab>
				<el-main class="right-main">
					<router-view></router-view>
				</el-main>
			</el-container>
		</el-container>
	</div>
</template>

<script setup>
import Home from "./Home.vue";
import CommontAside from "../components/CommonAside.vue";
import CommontHeader from "../components/CommonHeader.vue";
import CommonTab from "../components/CommonTab.vue";
</script>

<style scoped lang="less">
.common-layout,
.lay-container {
	height: 100%;
}
.el-header {
	background-color: #333;
}
</style>
