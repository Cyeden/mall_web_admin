import request from '@/utils/request'
export function policy() {
  return request({    //通过axios请求后端'/aliyun/oss/policy'接口
    url:'/aliyun/oss/policy',
    method:'get',
  })
}
