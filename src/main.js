// 这里是项目的入口文件
import Vue from 'vue'

import 'normalize.css/normalize.css'// A modern alternative to CSS resets

import ElementUI from 'element-ui'  //ElementUI组件
import 'element-ui/lib/theme-chalk/index.css'
import locale from 'element-ui/lib/locale/lang/zh-CN' // lang i18n
import VCharts from 'v-charts'      //对应后台页面中的图标

import '@/styles/index.scss'       // global css，样式文件

import App from './App'           //启动组件
import router from './router'     //路由，管理各种组件
import store from './store'       //store里面相当于全局变量，各种组件公用变量存在里面

import '@/icons'      // icon
import '@/permission' // permission control权限控制

Vue.use(ElementUI, { locale })
Vue.use(VCharts)

Vue.config.productionTip = false

new Vue({
  el: '#app',   // 挂载点：命令 Vue 去接管 index.html 里的那个 <div id="app">
  router,       // 挂载路由系统（让页面能跳转）
  store,        // 挂载 Vuex 状态管理（仓库）（让组件能共享状态）
  template: '<App/>',   // 指定 App 组件作为根组件（最外层的组件）,启动后立刻把 App.vue 这个组件渲染出来
  components: { App }   // 注册根组件
})
