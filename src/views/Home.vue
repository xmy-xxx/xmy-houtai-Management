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
		<el-col :span="16" style="margin-top: 20px">
			<div class="count">
				<el-card
					:body-style="{ display: 'flex', padding: 0 }"
					v-for="item in countData"
					:key="item.name"
				>
					<component
						:is="item.icon"
						class="icons"
						:style="{ background: item.color }"
					></component>
					<div class="detail">
						<p class="num">￥{{ item.value }}</p>
						<p class="txt">{{ item.name }}</p>
					</div>
				</el-card>
			</div>
			<el-card class="top-echart">
				<div ref="echart" style="height: 280px"></div>
			</el-card>
			<div class="graph">
				<el-card class="custom-card-padding">
					<div ref="userEchart" style="height: 260px"></div>
				</el-card>
				<el-card>
					<div ref="videoEchart" style="height: 260px"></div>
				</el-card>
			</div>
		</el-col>
	</el-row>
</template>

<script setup>
import * as echarts from "echarts";
import { onMounted, ref, reactive } from "vue";
import {
	getHomeDataAPI,
	getCountDataAPI,
	getChartDataAPI,
} from "@/apis/HomeData.js";
const getImgUrl = (user) => {
	return new URL(`../assets/images/${user}.png`, import.meta.url).href;
};

//数据——左下角标题
const tableLabel = ref({
	name: "课程",
	todayBuy: "今日购买",
	monthBuy: "本月购买",
	totalBuy: "总购买",
});
//数据——图表配置
const xOptions = reactive({
	// 图例文字颜色
	textStyle: {
		color: "#333",
	},
	legend: { top: "3%" },
	grid: {
		left: "20%",
	},
	// 提示框
	tooltip: {
		trigger: "axis",
	},
	xAxis: {
		type: "category", // 类目轴
		data: [],
		axisLine: {
			lineStyle: {
				color: "#17b3a3",
			},
		},
		axisLabel: {
			interval: 0,
			color: "#333",
		},
	},
	yAxis: [
		{
			type: "value",
			axisLine: {
				lineStyle: {
					color: "#17b3a3",
				},
			},
		},
	],
	color: ["#2ec7c9", "#b6a2de", "#5ab1ef", "#ffb980", "#d87a80", "#8d98b3"],
	series: [],
});
const pieOptions = reactive({
	tooltip: {
		trigger: "item",
	},
	legend: {top:'3%'},
	color: [
		"#0f78f4",
		"#dd536b",
		"#9462e5",
		"#a6a6a6",
		"#e1bb22",
		"#39c362",
		"#3ed1cf",
	],
	series: [],
});
//数据定义
const tableData = ref([]);
const countData = ref([]);
const ChartData = ref([]);
const echart = ref(null);
const userEchart = ref(null);
const videoEchart = ref(null);
const observer = ref(null);

//左下角数据
const getHomeData = async () => {
	const res = await getHomeDataAPI();
	tableData.value = res.tableData;
};
//右上角数据
const getCountData = async () => {
	const res = await getCountDataAPI();
	// console.log(res);
	countData.value = res;
};
//右下角数据-图表
const getChartData = async () => {
	const { orderData, videoData, userData } = await getChartDataAPI();
	// console.log(orderData, userData);
	// ChartData.value = res;
	//对第一个图表进行x轴和series赋值
	xOptions.xAxis.data = orderData.date;
	xOptions.series = Object.keys(orderData.data[0]).map((val) => {
		return {
			name: val,
			data: orderData.data.map((item) => item[val]),
			type: "line",
		};
	});
	const oneEchart = echarts.init(echart.value);
	oneEchart.setOption(xOptions);
	//对第二个图表
	xOptions.xAxis.data = userData.map((item) => item.date);

	xOptions.series = [
		{ name: "新增用户", data: userData.map((item) => item.new), type: "bar" },
		{
			name: "活跃用户",
			data: userData.map((item) => item.active),
			type: "bar",
		},
	];
	const twoEchart = echarts.init(userEchart.value);
	twoEchart.setOption(xOptions);
	//对饼状图进行渲染
	pieOptions.series = [
		{
			data: videoData,
			type: "pie",
		},
	];
	const threeEchart = echarts.init(videoEchart.value);
	threeEchart.setOption(pieOptions);

	//监听页面的变化
	observer.value = new ResizeObserver((en) => {
		oneEchart.resize();
		twoEchart.resize();
		threeEchart.resize();
	});
	//容器存在
	if (echart.value) observer.value.observe(echart.value);
	if (userEchart.value) observer.value.observe(userEchart.value);
	if (videoEchart.value) observer.value.observe(videoEchart.value);
};
//挂载
onMounted(() => {
	getHomeData();
	getCountData();
	getChartData();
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
			font-size: 16px;
			color: #999;
			span {
				color: #666;
				margin-left: 60px;
			}
		}
	}
	.user-table {
		margin-top: 20px;
		padding: 20px;
		font-size: 16px;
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
				margin-bottom: 50px;
			}
			.txt {
				font-size: 15px;
				text-align: center;
				color: #999;
			}
		}
	}
	.top-echart {
		height: 280px;
	}
	.graph {
		margin-top: 15px;
		display: flex;
		justify-content: space-between;
		.el-card {
			width: 48%;
			height: 260px;
		}
	}
	.count {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	.el-card {
		width: 32%;
		margin-bottom: 15px;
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
}
}

</style>
