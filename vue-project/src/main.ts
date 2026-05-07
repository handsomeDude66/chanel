import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

// 1. 引入你写好的路由配置
// 注意路径要和你文件夹里的实际路径一致，如果 router.js 在 components 文件夹下：
import router from './components/router.js'

const app = createApp(App)

// 2. 告诉 Vue 使用这个路由
app.use(router)

// 3. 最后再挂载
app.mount('#app')