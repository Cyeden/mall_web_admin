import request from '@/utils/request'
//"属性列表"以及"参数列表"

//初始化表 PmsProductAttributeController控制器接口，PmsProductAttributeService声明，PmsProductAttributeServiceImpl实现实现
export function fetchList(cid,params) {
  return request({
    url:'/productAttribute/list/'+cid,
    method:'get',
    params:params
  })
}

// “商品类型”——>“属性列表”——>"删除"
export function deleteProductAttr(data) {
  return request({
    url:'/productAttribute/delete',
    method:'post',
    data:data
  })
}

// “商品类型”——>“属性列表”——>"添加"
export function createProductAttr(data) {
  return request({
    url:'/productAttribute/create',
    method:'post',
    data:data
  })
}

// “商品类型”——>“属性列表”——>"编辑"
export function updateProductAttr(id,data) {
  return request({
    url:'/productAttribute/update/'+id,
    method:'post',
    data:data
  })
}
export function getProductAttr(id) {
  return request({
    url:'/productAttribute/'+id, // 商品分类id
    method:'get'
  })
}

// “商品分类”——>“修改”——>“筛选属性”初始化数据
// 这里根据分类id查[类型id,属性id]
export function getProductAttrInfo(productCategoryId) {
  return request({
    url:'/productAttribute/attrInfo/'+productCategoryId,
    method:'get'
  })
}
