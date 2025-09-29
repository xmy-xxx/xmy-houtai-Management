<template>
	<div class="body-login">
		<el-form
			:model="loginForm"
			class="login-container"
			@keyup.enter="handleLogin"
		>
			<h1>欢迎登录</h1>
			<el-form-item class="form-item-row">
				<p>账号：</p>
				<el-input
					type="input"
					placeholder="请输入账号"
					v-model="loginForm.username"
					class="form-input"
				></el-input>
			</el-form-item>
			<el-form-item class="form-item-row">
				<p>密码：</p>
				<el-input
					type="password"
					placeholder="请输入密码"
					v-model="loginForm.password"
					class="form-input"
				></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="handleLogin">登录</el-button>
			</el-form-item>
		</el-form>
	</div>
</template>

<script setup>
import { reactive } from "vue";
import { LoginAPI } from "@/apis/Login.js";
import { useAllDataStore } from "@/stores/index.js";
import { useRouter } from "vue-router";
const router = useRouter();
const AllDataStore = useAllDataStore();
const loginForm = reactive({
	username: "",
	password: "",
});
const handleLogin = async () => {
	const res = await LoginAPI(loginForm);
	console.log(res);
	AllDataStore.updateMenuList(res.menuList);
	AllDataStore.token = res.token;
	console.log(res.token);

	AllDataStore.addMenu(router);
	console.log("调用 addMenu 后，准备跳转 /home");
	router.push("/home");
};
</script>

<style scoped lang="less">
.body-login {
	width: 100%;
	height: 100%;
	background-image: url("../assets/images/background.png");
	background-size: 100%;
	overflow: hidden;
}
.login-container {
	height: 280px;
	width: 500px;
	background-color: #fff;
	border: 1px solid #eaeaea;
	border-radius: 15px;
	padding: 35px 35px 15px 35px;
	box-shadow: 0 0 25px #cacaca;
	margin: 250px auto;
	.form-item-row {
		display: flex;
		align-items: center;
		.form-input {
			height: 35px;
			flex: 1; /* 让输入框占满父容器剩余的宽度，自适应布局 */
		}
	}
	h1 {
		font-size: 25px;
		text-align: center;
		margin-bottom: 20px;
		color: #505450;
	}
	:deep(.el-form-item__content) {
		justify-content: center;
	}
}
</style>
