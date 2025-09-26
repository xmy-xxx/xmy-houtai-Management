<template>
	<div class="user-header">
		<el-button type="primary" @click="handleAdd">+新增</el-button>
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
					<el-button type="primary" size="small" @click="editData(scope.row)">
						编辑
					</el-button>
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
	<el-dialog
		v-model="dialogVisible"
		:title="action == 'add' ? '新增用户' : '编辑用户'"
		width="35%"
		:before-close="handleClose"
	>
		<!--需要注意的是设置了:inline="true"，
		会对el-select的样式造成影响，我们通过给他设置一个class=select-clearn
		在css进行处理-->
		<el-form :inline="true" :model="formUser" :rules="rules" ref="userForm">
			<el-row>
				<el-col :span="12">
					<el-form-item label="姓名" prop="name">
						<el-input v-model="formUser.name" placeholder="请输入姓名" />
					</el-form-item>
				</el-col>
				<el-col :span="12">
					<el-form-item label="年龄" prop="age">
						<el-input v-model.number="formUser.age" placeholder="请输入年龄" />
					</el-form-item>
				</el-col>
			</el-row>
			<el-row>
				<el-col :span="12">
					<el-form-item class="select-clearn" label="性别" prop="sex">
						<el-select v-model="formUser.sex" placeholder="请选择">
							<el-option label="男" value="1" />
							<el-option label="女" value="0" />
						</el-select>
					</el-form-item>
				</el-col>
				<el-col :span="12">
					<el-form-item label="出生日期" prop="birth">
						<el-date-picker
							v-model="formUser.birth"
							type="date"
							placeholder="请输入"
							style="width: 100%"
						/>
					</el-form-item>
				</el-col>
			</el-row>
			<el-row>
				<el-form-item label="地址" prop="addr">
					<el-input v-model="formUser.addr" placeholder="请输入地址" />
				</el-form-item>
			</el-row>
			<el-row style="justify-content: flex-end">
				<el-form-item>
					<el-button type="primary" @click="handleCancel">取消</el-button>
					<el-button type="primary" @click="onSubmit">确定</el-button>
				</el-form-item>
			</el-row>
		</el-form>
	</el-dialog>
</template>

<script setup>
import { ref, onMounted, reactive } from "vue";
import {
	getUserAPI,
	deleteUserAPI,
	addUserAPI,
	editUserAPI,
} from "@/apis/User.js";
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
			sexLabel: item.sex === "1" ? "男" : "女",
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
		const res = await deleteUserAPI({ id: val });
		console.log(res);

		ElMessage({
			showClose: true,
			message: "删除成功",
			type: "success",
		});
		getUserData();
	});
};
//新增用户
const action = ref("add");
const dialogVisible = ref(false);
const formUser = reactive({});
const userForm = ref(null);
//表单校验规则
const rules = reactive({
	name: [{ required: true, message: "姓名是必填项", trigger: "blur" }],
	age: [
		{ required: true, message: "年龄是必填项", trigger: "blur" },
		{ type: "number", message: "年龄必须是数字" },
	],
	sex: [{ required: true, message: "性别是必选项", trigger: "change" }],
	birth: [{ required: true, message: "出生日期是必选项" }],
	addr: [{ required: true, message: "地址是必填项" }],
});
// 对话框右上角的关闭事件
const handleClose = () => {
	userForm.value.resetFields();
	dialogVisible.value = false;
};
const handleCancel = () => {
	userForm.value.resetFields();
	dialogVisible.value = false;
};
const handleAdd = () => {
	action.value = "add";
	//打开对话窗
	dialogVisible.value = true;
};
const timeFormat = (time) => {
	let newtime = new Date(time);
	let year = newtime.getFullYear();
	let month = newtime.getMonth() + 1;
	let date = newtime.getDate();
	function add(m) {
		return m < 10 ? "0" + m : m;
	}
	return year + "-" + add(month) + "-" + add(date);
};
//点击验证
const onSubmit = () => {
	userForm.value.validate(async (vaild) => {
		if (vaild) {
			let res = null;
			//这里为什么要单独校验日期？
			//是因为在新增阶段：el-date-picker 正常选择时返回 Date 对象，后端接口接收日期时，不会接受 Date 对象
			//因为 Date 对象传参时会被自动转成 “非标准字符串”，比如 Fri Sep 26 2024...），而是要求 固定格式的字符串（如 YYYY-MM-DD）。
			//而在编辑阶段，日期格式已经被格式化，所以是正常的格式，不需要再次格式化
			formUser.birth = /^\d{4}-\d{2}-\d{2}$/.test(formUser.birth)
				? formUser.birth
				: timeFormat(formUser.birth);
			if (action.value === "add") {
				// console.log(formUser);
				res = await addUserAPI(formUser);
			}else {
				res = await editUserAPI(formUser);
				dialogVisible.value = false;
				getUserData();
			}
			if (res) {
				dialogVisible.value = false;
				//表单信息重置
				userForm.value.resetFields();
				getUserData();
			}
		} else {
			ElMessage({
				showClose: true,
				message: "请输入正确的答案",
				type: "error",
			});
		}
	});
};
const editData =async (val) => {
	// console.log(val);
	action.value = "edit";
	const res =await editUserAPI({ id: val.id });
	dialogVisible.value = true;
	Object.assign(formUser, { ...val, sex: "" + val.sex });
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