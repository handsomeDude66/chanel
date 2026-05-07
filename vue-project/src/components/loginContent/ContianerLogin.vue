<script setup lang="ts">
import axios from 'axios'
import { reactive } from 'vue'

// 这里的属性名必须和你的 Java 实体类变量名一致，方便后端接收
const loginForm = reactive({
  username: '',
  password: '',
  errorUsername: '',
  errorPassword: '',

  validateUsername() {
    this.errorUsername = ''
    if (!this.username) {
      this.errorUsername = '用户名不能为空'
    } else if (this.username.length > 10) {
      this.errorUsername = '用户名不能超过10个字符'
    }
  },

  validatePassword() {
    this.errorPassword = ''
    if (!this.password) {
      this.errorPassword = '密码不能为空'
    } else if (this.password.length < 4) {
      this.errorPassword = '密码长度不能少于4位'
    }
  }
})

function handleLogin() {
  loginForm.validateUsername()
  loginForm.validatePassword()

  if (!loginForm.errorUsername && !loginForm.errorPassword) {
    axios
        .post('/signIn.do', {
          // 注意：这里建议使用后端最可能期待的键名
          // 如果后端 User 对象属性是 username/password，就用下面这两个
          username: loginForm.username,
          password: loginForm.password

          // 如果后端 Service 是用 params.get("name") 获取的，则需改为：
          // name: loginForm.username,
          // inv: loginForm.password
        })
        .then((response) => {
          // 注意：由于你的后端 signIn.do 返回值是 void
          // axios 会收到一个 200 状态码但 data 为空
          // 建议后端改为返回 boolean，否则这里 response.data 永远是空的
          console.log("请求已发送，状态码：", response.status)
        })
        .catch((e) => {
          console.log("登录失败：", e)
        })
  }
}
</script>

<template>
  <div class="login-wrapper">
    <div class="login-card">
      <div class="header">
        <h1>LOGIN</h1>
        <p>CHANEL AUTHENTICATION</p>
      </div>

      <div class="input-group">
        <div class="input-item">
          <input
              type="text"
              v-model="loginForm.username"
              @blur="loginForm.validateUsername"
              required
              autocomplete="username"
          />
          <label>Username</label>
          <span class="error-msg">{{ loginForm.errorUsername }}</span>
          <div class="underline"></div>
        </div>

        <div class="input-item">
          <input
              type="password"
              v-model="loginForm.password"
              @blur="loginForm.validatePassword"
              required
              autocomplete="current-password"
          />
          <label>Password</label>
          <span class="error-msg">{{ loginForm.errorPassword }}</span>
          <div class="underline"></div>
        </div>
      </div>

      <div class="action-area">
        <button @click="handleLogin" class="submit-btn">SIGN IN</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 保持高级感设计 */
.login-wrapper {
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #fff;
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 400px;
  padding: 40px;
  display: flex;
  flex-direction: column;
}

.header {
  text-align: center;
  margin-bottom: 50px;
}

.header h1 {
  font-size: 26px;
  letter-spacing: 6px;
  font-weight: 900;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 35px;
}

.input-item {
  position: relative;
}

input {
  width: 100%;
  border: none;
  border-bottom: 1px solid #d1d1d1;
  padding: 10px 0;
  font-size: 16px;
  outline: none;
  background: transparent;
}

label {
  position: absolute;
  left: 0;
  top: 10px;
  color: #999;
  transition: 0.3s ease all;
  pointer-events: none;
}

.underline {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #000;
  transition: 0.4s ease all;
}

input:focus ~ .underline {
  width: 100%;
}

input:focus ~ label,
input:valid ~ label {
  transform: translateY(-20px);
  font-size: 12px;
  color: #000;
  font-weight: bold;
}

.error-msg {
  position: absolute;
  bottom: -20px;
  left: 0;
  font-size: 11px;
  color: #ff0000;
}

.submit-btn {
  margin-top: 60px;
  width: 100%;
  padding: 15px;
  background: #000;
  color: #fff;
  border: none;
  letter-spacing: 2px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.submit-btn:hover {
  opacity: 0.8;
}

/* === 媒体查询：适配不同屏幕 === */

/* 桌面端大屏幕：增加间距 */
@media (min-width: 1024px) {
  .login-card {
    max-width: 450px;
    border: 1px solid #eee; /* 桌面端加个淡淡的边框 */
  }
}

/* 移动端手机：去掉 padding 撑满宽度 */
@media (max-width: 480px) {
  .login-wrapper {
    align-items: flex-start; /* 手机端靠上显示 */
    padding-top: 20%;
  }
  .login-card {
    padding: 20px;
  }
  .header h1 {
    font-size: 22px;
  }
}
</style>