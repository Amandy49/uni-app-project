<template>
	<swiper class="banner" indicator-dots circularn autoplay indicator-color="#4cd964">
		<swiper-item v-for="item in pictures" :key="item.id">
			<image @tap="onPreviewImage(item.url)" :src="item.url"></image>
		</swiper-item>
	</swiper>
</template>

<script>
	export default {
		data() {
			return {
				title: 'Hello mandy',
				//轮播图数据
				pictures:[
					{id:'1',url:"/static/1.jpg"},
					{id:'2',url:"/static/2.jpg"},
					{id:'3',url:"/static/3.jpg"},
					{id:'4',url:"/static/4.jpg"},
					{id:'5',url:"/static/5.jpg"},
					{id:'6',url:"/static/6.jpg"},
					{id:'7',url:"/static/7.jpg"},
					{id:'8',url:"/static/8.jpg"},
				]
			}
		},
		onLoad() {

		},
		methods: {
			onPreviewImage(url){
				// console.log(url)
				wx.previewImage({
					urls:this.pictures.map(v=>url),
					current:url
				})
				
			}

		}
	}
</script>

<style>
	.banner,
	.banner image
	{
		width: 750rpx;
		height: 750rpx;
	}
</style>
