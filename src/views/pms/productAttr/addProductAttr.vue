<template>
  <product-attr-detail :is-edit='false'></product-attr-detail>
</template>
<!--“商品类型”——>“属性列表”——>"添加"-->
<script>
  import ProductAttrDetail from './components/ProductAttrDetail'  // 有同名组件，注意路径区分，这里的组件是src\views\pms\productAttr\components\ProductAttrDetail.vue
  export default {
    name: 'addProductAttr',
    components: { ProductAttrDetail }
  }
</script>

<style scoped>

</style>
