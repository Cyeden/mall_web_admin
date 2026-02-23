<template> 
  <product-cate-detail :is-edit='false'></product-cate-detail>
</template>
<script>
  /**
   * 之所以嵌套一层组件，是因为添加和编辑商品分类的表单是一样的，所以把它们公用一个组件。然后根据is-edit来区分是添加还是编辑
   */
  import ProductCateDetail from './components/ProductCateDetail'  //./components/ProductCateDetail里面就是添加与编辑公用的组件，这里把它引用一下；
  export default {
    name: 'addProductCate',
    components: { ProductCateDetail }
  }
</script>
<style>
</style>


