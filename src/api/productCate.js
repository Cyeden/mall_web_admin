import request from '@/utils/request'
// request=axios  asiox({ })   $.ajax    
// 商品分类
export function fetchList(parentId,params) {
  return request({ //request封装好了，其实就是可以看做asiox，在这里就是调用asiox的实例请求后端接口
    url:'/productCategory/list/'+parentId,
    method:'get',
    params:params  //get请求传参用params,post请求传参用data
  })
}
export function deleteProductCate(id) {
  return request({
    url:'/productCategory/delete/'+id,
    method:'post'
  })
}

export function createProductCate(data) {
  return request({
    url:'/productCategory/create',
    method:'post',
    data:data
  })
}

// 传给后端分类id和修改的数据
export function updateProductCate(id,data) {
  return request({
    url:'/productCategory/update/'+id,
    method:'post',
    data:data
  })
}

export function getProductCate(id) {
  return request({
    url:'/productCategory/'+id,
    method:'get',
  })
}

export function updateShowStatus(data) {
  return request({
    url:'/productCategory/update/showStatus',
    method:'post',
    data:data
  })
}

export function updateNavStatus(data) {
  return request({
    url:'/productCategory/update/navStatus',
    method:'post',
    data:data
  })
}

//"商品列表"——>"商品分类"的cascader
//后端：PmsProductCategoryController.java——>PmsProductCategoryService.java——>PmsProductCategoryServiceImpl.java
export function fetchListWithChildren() {
  return request({
    url:'/productCategory/list/withChildren',
    method:'get'
  })
}
 