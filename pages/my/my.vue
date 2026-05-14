<template>
  <view class="my-page">
    
    <!-- 用户信息 -->
    <view class="user-info">
      <image src="/static/avatar.png" class="avatar"></image>
      <text class="username">小明同学</text>
    </view>

    <!-- 菜单 -->
   <view class="menu-list">
       <view class="menu-item" v-for="(item,index) in menuList" :key="index">
           <text>{{item.title}}</text>
           <uni-icons type="right" size="20" color="#999"></uni-icons>
       </view>
   </view>

  </view>
</template>

<script>
export default {
  data(){
     return{
         menuList:[
             {title:"my list"},
             {title:"my faver landsacape"},
             {title:"setting"},
             {title:"about us"}
         ]
     };
  }
};
</script>

<style scoped>
.my-page {
  background: #f5f5f5;
  min-height: 100vh;
}

/* 用户信息 */
.user-info {
  background: #27ba9b;
  padding: 60rpx 30rpx;
  display: flex;
  align-items: center;
  color: #fff;
}
.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  margin-right: 20rpx;
  background: #fff;
}
.username {
  font-size: 36rpx;
}

/* 菜单 */
.menu-list {
  background: #fff;
  margin: 20rpx;
  border-radius: 16rpx;
}
.menu-item {
  display: flex;
  justify-content: space-between;
  padding: 30rpx;
  font-size: 30rpx;
  border-bottom: 1rpx solid #eee;
}
.menu-item:last-child {
  border-bottom: none;
}
</style>