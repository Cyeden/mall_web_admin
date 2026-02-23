import request from '@/utils/request'
//“商品分类”

//初始化，获取商品列表 后端——>PmsProductAttributeCategoryController.java——>PmsProductAttributeCategoryService.java(声明)——>PmsProductAttributeCategoryServiceImpl.java中实现
export function fetchList(params) {
  return request({
    url:'/productAttribute/category/list',
    method:'get',
    params:params
  })
}

//添加类型，请求后端  “商品分类”——>"添加"
export function createProductAttrCate(data) {
  return request({
    url:'/productAttribute/category/create',
    method:'post',
    data:data
  })
}

//删除，请求后端    “商品分类”——>"删除"
export function deleteProductAttrCate(id) {
  return request({
    url:'/productAttribute/category/delete/'+id,
    method:'get'
  })
}

//编辑，请求后端  “商品分类”——>"编辑"
export function updateProductAttrCate(id,data) {
  return request({
    url:'/productAttribute/category/update/'+id,
    method:'post',
    data:data
  })
}
//获取筛选属性里面的cascader数据  “商品分类”——>"添加"——>"筛选属性"
// 一级：pms_product_attribute_category (商品类型)中的name字段
// 二级：pms_product_attribute (商品属性)中的name字段 且 type=1（SPU参数）
export function fetchListWithAttr() {
  return request({
    url:'/productAttribute/category/list/withAttr',
    method:'get'
  })
}
