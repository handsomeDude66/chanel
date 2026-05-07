import { createRouter, createWebHashHistory } from 'vue-router' // 注意这里改成了 Hash
import ContainerLogin from './loginContent/ContianerLogin.vue'
import ContainerShopping from './shoppingContent/ContainerShopping.vue'

const router = createRouter({
  history: createWebHashHistory(), // 改为这个模式
  routes: [
    { path: '/login', component: ContainerLogin },
    { path: '/home', component: ContainerShopping },
    { path: '/', redirect: '/login' }
  ]
})

export default router