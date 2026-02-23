import request from '@/utils/request'

//初始化“商品列表”——>“筛选搜索”——>“查询”
//后端：PmsProductController.java——>PmsProductService.java——>PmsProductServiceImpl.java——>public Page list(ProductConditionDTO condition){}
export function fetchList(params) { 
  return request({
    url:'/product/list',
    method:'get',
    params:params
  })
}

export function fetchSimpleList(params) {
  return request({
    url:'/product/simpleList',
    method:'get',
    params:params
  })
}

//“商品列表”——>“数据列表”——>“删除”
export function updateDeleteStatus(params) {
  return request({
    url:'/product/update/deleteStatus',
    method:'post',
    params:params
  })
}

//“新品”
export function updateNewStatus(params) {
  return request({
    url:'/product/update/newStatus',
    method:'post',
    params:params
  })
}

//"推荐"
export function updateRecommendStatus(params) {
  return request({
    url:'/product/update/recommendStatus',
    method:'post',
    params:params
  })
}

//"上架"
export function updatePublishStatus(params) {
  return request({
    url:'/product/update/publishStatus',
    method:'post',
    params:params
  })
}

//"添加商品"——>"填写商品属性"——>"提交"（添加商品)
export function createProduct(data) {
  return request({
    url:'/product/create',
    method:'post',
    data:data
  })
}

// "商品列表"——>"数据列表"——>"编辑"状态下的提交
export function updateProduct(id,data) {
  return request({
    url:'/product/update/'+id,
    method:'post',
    data:data
  })
}

// "商品列表"——>"数据列表"——>"编辑"的初始化（编辑状态下的商品信息）
export function getProduct(id) {
  return request({
    url:'/product/updateInfo/'+id,
    method:'get',
  })
}

