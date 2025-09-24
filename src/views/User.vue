<template>
	<div class="user-header">
		<el-button type="primary">+新增</el-button>
		<el-form :inline="true">
			<el-form-item label="请输入">
				<el-input placeholder="请输入用户名" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary">搜索</el-button>
			</el-form-item>
		</el-form>
	</div>
</template>

<script setup>
</script>



<style scoped lang="less">
.user-header {
	display: flex;
	justify-content: space-between;
}
</style>