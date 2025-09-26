<template>
	<div class="user-header">
		<el-button type="primary">+新增</el-button>
		<el-form :inline="true" :model="formInline">
			<el-form-item label="请输入">
				<el-input placeholder="请输入用户名" v-model="formInline.keyWord" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="handleClick">搜索</el-button>
			</el-form-item>
		</el-form>
	</div>
	<div class="table">
		<!-- 为什么 :data="tableData" 就能自动遍历行数据？
因为 el-table 组件 内部已经帮你写好了 “遍历行” 的代码，你只需要传递数据源即可，无需手动写 v-for。 -->
		<el-table :data="tableData" style="width: 100%">
			<el-table-column
				v-for="item in tableLabel"
				:key="item.prop"
				:width="item.width ? item.width : 125"
				:prop="item.prop"
				:label="item.label"
			/>
			<el-table-column label="操作">
				<template #="scope">
					<el-button type="primary" size="small"> 编辑 </el-button>
					<el-button type="danger" size="small" @click="DelData(scope.row.id)"
						>删除</el-button
					>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination
			class="pager"
			background
			layout="prev, pager, next"
			:total="config.total"
			@current-change="handleChange"
		/>
	</div>
</template>

<script setup>
import { ref, onMounted, reactive } from "vue";
import { getUserAPI, deleteUserAPI } from "@/apis/User.js";
import { ElMessage, ElMessageBox } from "element-plus";

const formInline = reactive({
	keyWord: "",
});
const config = reactive({
	page: 1,
	name: "",
	total: 0,
});
const handleClick = () => {
	config.name = formInline.keyWord;
	getUserData();
};

const tableLabel = reactive([
	{
		prop: "name",
		label: "姓名",
	},
	{
		prop: "age",
		label: "年龄",
	},
	{
		prop: "sexLabel",
		label: "性别",
	},
	{
		prop: "birth",
		label: "出生日期",
		width: 200,
	},
	{
		prop: "addr",
		label: "地址",
		width: 400,
	},
]);
const list = ref([]);
const tableData = ref([]);
const getUserData = async () => {
	const data = await getUserAPI(config);
	console.log(data);
	tableData.value = data.list.map((item) => {
		return {
			...item,
			sexLabel: item.sex === 1 ? "男" : "女",
		};
	});
	config.total = data.count;
};
const handleChange = (page) => {
	config.page = page;
	getUserData();
	console.log("我重新请求了数据");
};
//删除用户
const DelData = (val) => {
	console.log(val);

	ElMessageBox.confirm("你确定要删除吗").then(async () => {
		const res = await deleteUserAPI({ id: val});
		console.log(res);
		
		ElMessage({
			showClose: true,
			message: "删除成功",
			type: "success",
		});
		getUserData();
	});
};

onMounted(() => {
	getUserData();
});
</script>



<style scoped lang="less">
.user-header {
	display: flex;
	justify-content: space-between;
}
.table {
	position: relative;
	height: 520px;
	.pager {
		position: absolute;
		right: 10px;
		bottom: 30px;
	}
	.el-table {
		width: 100%;
		height: 500px;
	}
}
.select-clearn {
	display: flex;
}
</style>