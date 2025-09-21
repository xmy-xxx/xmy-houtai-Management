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
				<el-main class="right-main">main</el-main>
			</el-container>
		</el-container>
	</div>
</template>

<script setup>
import CommontAside from "../components/CommonAside.vue";
import CommontHeader from '../components/CommonHeader.vue'
</script>

<style scoped lang="less">
.common-layout,
.lay-container {
	height: 100%;
}
.el-header {
	background-color: #333;
}
.right-main {
	background-color: pink;
}
</style>
