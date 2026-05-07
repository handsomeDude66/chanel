import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    proxy: {
      // 代理所有以 .do 结尾的请求到 8080 端口
      '^/.*\\.do': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        // 如果你的后端有 context-path（如 /chanel），请打开下面这行：
        // rewrite: (path) => path.replace(/^\//, '/chanel/')
      }
    }
  }
})