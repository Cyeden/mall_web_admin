//这个文件将axios做了一定处理，封装到request
import axios from 'axios'
import { Message, MessageBox } from 'element-ui'
import store from '../store'
import { getToken } from '@/utils/auth'

// 创建axios实例 --->service
const service = axios.create({
  baseURL: process.env.BASE_API, // api的base_url
  timeout: 15000,                // 请求超时时间，超过15秒默认请求失败
 // withCredentials:true        // 设置请求携带cookie  保证session有效性
})

// request拦截器,每次请求前做一些处理
service.interceptors.request.use(config => {
  if (store.getters.token) { 
    config.headers['Authorization'] = getToken() // 让每个请求携带自定义token 请根据实际情况自行修改
  }
  return config
}, error => {
  // Do something with request error
  console.log(error) // for debug
  Promise.reject(error)
})

// respone拦截器,每次响应后做一些处理
service.interceptors.response.use(
  response => {
  /**
  * 先一步检查后端放回数据中的code是否为200,如果不是200,则抛错
  */
    const res = response.data
    if (res.code !== 200) { 

      // 401:未登录;
      if (res.code === 401) {
        MessageBox.confirm('你已被登出，可以取消继续留在该页面，或者重新登录', '确定登出', {
          confirmButtonText: '重新登录',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          store.dispatch('FedLogOut').then(() => {
            location.reload()// 为了重新实例化vue-router对象 避免bug
          })
        })
        return res;
      } 
      else if (res.code === 403) {
        Message({
          message: res.message,
          type: 'warning',
          duration: 3 * 1000
        })
        return res;
      }
      Message({
        message: res.message,
        type: 'error',
        duration: 3 * 1000
      })
      return Promise.reject(res.message)
    } else {
      return response.data
    }
  },
  error => {
    console.log('err' + error)// for debug
    Message({
      message: error.message,
      type: 'error',
      duration: 3 * 1000
    })
    return Promise.reject(error)
  }
)

export default service
