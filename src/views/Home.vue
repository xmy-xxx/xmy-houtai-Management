<template>
	<el-row class="home" :gutter="20">
		<el-col :span="8" style="margin-top: 20px">
			<el-card shadow="hover">
				<div class="user">
					<img :src="getImgUrl('user')" class="user" />
					<div class="user-info">
						<p class="user-info-admin">Lucy</p>
						<p class="user-info-p">超级管理员</p>
					</div>
				</div>
				<div class="login-info">
					<p>上次登录时间：<span>2025-6-30</span></p>
					<p>上次登录地点：<span>南京</span></p>
				</div>
			</el-card>
			<el-table :data="tableData" style="width: 100%" class="user-table">
				<el-table-column prop="name" :label="tableLabel.name" />
				<el-table-column prop="todayBuy" :label="tableLabel.todayBuy" />
				<el-table-column prop="monthBuy" :label="tableLabel.monthBuy" />
				<el-table-column prop="totalBuy" :label="tableLabel.totalBuy" />
			</el-table>
		</el-col>
	</el-row>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getHomeDataAPI } from "@/apis/HomeData.js";
const getImgUrl = (user) => {
	return new URL(`../assets/images/${user}.png`, import.meta.url).href;
};
const tableData = ref([]);
const getHomeData = async () => {
	const res = await getHomeDataAPI();
	// console.log(res.tableData);
	tableData.value=res.tableData
};
onMounted(() => getHomeData());

const tableLabel = ref({
	name: "课程",
	todayBuy: "今日购买",
	monthBuy: "本月购买",
	totalBuy: "总购买",
});
</script>

<style scoped lang="less">
.home {
	height: 100%;
	overflow: hidden;
	.user {
		display: flex;
		align-items: center;
		border-bottom: 1px solid #ccc;
		margin-bottom: 20px;
		img {
			width: 150px;
			height: 150px;
			border-radius: 50%;
			margin-right: 40px;
		}
		.user-info {
			p {
				line-height: 45px;
			}
			.user-info-p {
				color: #999;
			}
			.user-info-admin {
				font-size: 30px;
			}
		}
	}
	.login-info {
		p {
			line-height: 30px;
			font-size: 14px;
			color: #999;
			span {
				color: #666;
				margin-left: 60px;
			}
		}
	}
	.user-table {
		margin-top: 20px;
	}
	.num {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		.el-card {
			width: 32%;
			margin-bottom: 20px;
		}
		.icons {
			width: 80px;
			height: 80px;
			font-size: 30px;
			text-align: center;
			line-height: 80px;
			color: #fff;
		}
		.detail {
			margin-left: 15px;
			display: flex;
			flex-direction: column;
			justify-content: center;
			.num {
				font-size: 30px;
				margin-bottom: 10px;
			}
			.txt {
				font-size: 15px;
				text-align: center;
				color: #999;
			}
		}
	}
	.graph {
		margin-top: 20px;
		display: flex;
		justify-content: space-between;
		.el-card {
			width: 48%;
			height: 260px;
		}
	}
}
</style>
