<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goTo = (path: string) => {
  router.push(path)
}
</script>

<template>
  <div class="main-layout">
    <header class="top-nav">
      <div class="logo">CHANEL</div>

      <div class="nav-icons">
        <button class="icon-btn" @click="goTo('/home')" title="搜索">
          <i class="fa fa-search"></i>
        </button>
        <button class="icon-btn" @click="goTo('/login')" title="登录">
          <i class="fa fa-user"></i>
        </button>
      </div>
    </header>

    <main class="content-body">
      <router-view></router-view>
    </main>
  </div>
</template>

<style scoped>
.top-nav {
  display: flex;
  justify-content: space-between; /* 左右两端对齐 */
  align-items: center;
  padding: 10px 20px;
  background-color: #fff;
  border-bottom: 1px solid #e5e5e5;
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  font-weight: bold;
  font-size: 20px;
  letter-spacing: 2px;
}

.nav-icons {
  display: flex;
  gap: 15px; /* 图标之间的间距 */
}

.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px; /* 控制图标大小 */
  color: #333;
  transition: color 0.2s;
  padding: 5px;
}

.icon-btn:hover {
  color: #888; /* 悬停颜色变浅 */
}

.content-body {
  flex: 1;
}
</style>