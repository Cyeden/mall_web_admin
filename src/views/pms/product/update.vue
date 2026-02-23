<template> 
  <product-detail :is-edit='true'></product-detail>
</template>
<script>
  import ProductDetail from './components/ProductDetail'
  export default {
    name: 'updateProduct',               // "商品列表"——>"数据列表"——>"编辑"
    components: { ProductDetail }
  }
</script>
<style>
</style>
