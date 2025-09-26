<template>
	<div class="tags">
		<!--closable是否有关闭按钮,hoem标签不能关闭所以为false
			effect主题，找到当前路由对应的tab，设置'dark'高亮主题
		-->
		<el-tag
			v-for="(tag, index) in tags"
			:key="tag.name"
			:closable="tag.name !== 'home'"
			:effect="route.name === tag.name ? 'dark' : 'plain'"
			@click="handleMenu(tag)"
			@close="handleClose(tag, index)"
		>
			{{ tag.label }}
		</el-tag>
	</div>
</template>


<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAllDataStore } from "@/stores";
const AllDataStore = useAllDataStore();
const route = useRoute();
const router = useRouter();
const tags = AllDataStore.tags;
// tag标签的切换
const handleMenu = (tag) => {
	//用 tag.name 跳转时，router.push(tag.name) 会自动匹配到对应的路由，
	//且 route.name 会准确更新为 tag.name，与高亮判断条件完全同步，避免匹配异常。
	router.push(tag.name);
	//同步菜单状态
	AllDataStore.selectMenu();
};
//关闭tag标签
const handleClose = (tag, index) => {
	//通过pinia管理的
	AllDataStore.updateTags(tag);
	// console.log(index);

	//路由跳转
	if (index === tags.length) {
		AllDataStore.selectMenu(tags[index - 1]);
		router.push(tags[index - 1].name);
	} else {
		AllDataStore.selectMenu(tags[index]);
		router.push(tags[index].name);
	}
};
</script>

<style lang="less" scoped>
.tags {
	margin: 10px 0 -10px 20px;
}
.el-tag {
	margin-right: 10px;
}
</style>