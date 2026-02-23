<!---“商品分类”——>"添加"/"编辑"，这里是“添加”与“编辑”都会公用的组件-->
<template>
  <el-card class="form-container" shadow="never">
    <el-form :model="productCate"
             :rules="rules"
             ref="productCateFrom"
             label-width="150px">
      <el-form-item label="分类名称：" prop="name">
        <el-input v-model="productCate.name"></el-input>
      </el-form-item>
      <el-form-item label="上级分类：">
        <el-select v-model="productCate.parentId"
                   placeholder="请选择分类">
          <!--这个要提供可以选择类别的候选项，所以要调用方法将数据读到selectProductCateList数组中-->
          <el-option
            v-for="item in selectProductCateList"
            :key="item.id"
            :label="item.name"
            :value="item.id">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="数量单位：">
        <el-input v-model="productCate.productUnit"></el-input>
      </el-form-item>
      <el-form-item label="排序：">
        <el-input v-model="productCate.sort"></el-input>
      </el-form-item>
      <el-form-item label="是否显示：">
        <el-radio-group v-model="productCate.showStatus">
          <el-radio :label="1">是</el-radio>
          <el-radio :label="0">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="是否显示在导航栏：">
        <el-radio-group v-model="productCate.navStatus">
          <el-radio :label="1">是</el-radio>
          <el-radio :label="0">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="分类图标：">
        <!--single-upload是自定义的一个组件-->
        <single-upload v-model="productCate.icon"></single-upload>
      </el-form-item>
      <!--这里是循环显示用户在“筛选属性”中勾选的多条数据-->
      <el-form-item v-for="(filterProductAttr, index) in filterProductAttrList"
                    :label="index | filterLabelFilter"
                    :key="filterProductAttr.key"
      >
        <el-cascader
          clearable
          v-model="filterProductAttr.value"
          :options="filterAttrs">
        </el-cascader>
        <el-button style="margin-left: 20px" @click.prevent="removeFilterAttr(filterProductAttr)">删除</el-button>
      </el-form-item>
      <el-form-item>
        <el-button size="small" type="primary" @click="handleAddFilterAttr()">新增</el-button>
      </el-form-item>
      <el-form-item label="关键词：">
        <el-input v-model="productCate.keywords"></el-input>
      </el-form-item>
      <el-form-item label="分类描述：">
        <el-input type="textarea" :autosize="true" v-model="productCate.description"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit('productCateFrom')">提交</el-button>
        <el-button v-if="!isEdit" @click="resetForm('productCateFrom')">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card> 
</template>

<script>
  import {fetchList, createProductCate, updateProductCate, getProductCate} from '@/api/productCate';
  import {fetchListWithAttr} from '@/api/productAttrCate';
  import {getProductAttrInfo} from '@/api/productAttr';
  import SingleUpload from '@/components/Upload/singleUpload';  //单独的上传组件图标

  // 定义一个默认的商品分类对象，对应后端的PmsProductCategoryDTO
  const defaultProductCate = {  
    description: '',
    icon: '',
    keywords: '',
    name: '',
    navStatus: 0,
    parentId: 0,
    productUnit: '',
    showStatus: 0,
    sort: 0,
    productAttributeIdList: []
  };
  export default {
    name: "ProductCateDetail",
    components: {SingleUpload},
    props: {
      isEdit: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        productCate: Object.assign({}, defaultProductCate),  // 深拷贝defaultProductCate
        selectProductCateList: [],
        rules: {
          name: [
            {required: true, message: '请输入品牌名称', trigger: 'blur'},
            {min: 2, max: 140, message: '长度在 2 到 140 个字符', trigger: 'blur'}
          ]
        },
        filterAttrs: [],
        filterProductAttrList: [{
          value: []
        }]
      }
    },
    created() {   // 生命周期
      if (this.isEdit) { //是否“修改”
        // 初始化修改数据
        getProductCate(this.$route.query.id).then(response => { //请求后端
          this.productCate = response.data;
        });
        // 根据商品分类id获取 当前分类保存的筛选属性关联数据 初始化筛选属性级联数据  当 filterProductAttr.value 的值发生变化时，el-cascader 会根据 filterAttrs 中的 value 和 label 映射关系，自动显示对应的名称。
        getProductAttrInfo(this.$route.query.id).then(response => {
          if (response.data != null && response.data.length > 0) {
            this.filterProductAttrList = [];
            for (let i = 0; i < response.data.length; i++) {
              this.filterProductAttrList.push({
                key: Date.now() + i,
                value: [response.data[i].attributeCategoryId, response.data[i].attributeId]  // 是【商品类型id，商品属性id】
              })
            }
          }
        });
      } else {
        this.productCate = Object.assign({}, defaultProductCate);
      }
      this.getSelectProductCateList();
      // 初始化筛选属性级联数据
      this.getProductAttrCateList();
    },
    methods: {
      getSelectProductCateList() {       //获取SelectProductCateList
        // parentiId=0 只筛选一级分类
        fetchList(0, {pageSize: 100, pageNum: 1}).then(response => {       //调用了fetchList，但是parentiId=0写死了， 只筛选一级分类
          this.selectProductCateList = response.data.list;
          this.selectProductCateList.unshift({id: 0, name: '无上级分类'});  //向数组的开头添加一个或更多元素，如果当前添加的商品就是一级分类，例如添加衣服。那么就没有上级分类
        });
      },
      getProductAttrCateList() { //获取筛选属性里面的cascader数据
        fetchListWithAttr().then(response => {
          let list = response.data;//list<dto> 
          // 循环
          for (let i = 0; i < list.length; i++) {
            let productAttrCate = list[i];  // 拿到对应的dto对象
            let children = [];
            if (productAttrCate.productAttributeList != null && productAttrCate.productAttributeList.length > 0) {
              // 循环商品SPU属性list
              for (let j = 0; j < productAttrCate.productAttributeList.length; j++) {
                children.push({
                  label: productAttrCate.productAttributeList[j].name,
                  value: productAttrCate.productAttributeList[j].id
                })
              }
            }
            this.filterAttrs.push({label: productAttrCate.name, value: productAttrCate.id, children: children});
          }
        });
      },
      getProductAttributeIdList() {
        //获取选中的筛选商品属性
        let productAttributeIdList = [];
        for (let i = 0; i < this.filterProductAttrList.length; i++) {
          let item = this.filterProductAttrList[i];
          if (item.value !== null && item.value.length === 2) {
            // 拿到商品属性id
            productAttributeIdList.push(item.value[1]);
          }
        }
        return productAttributeIdList;
      },
      onSubmit(formName) {                             //提交
        this.$refs[formName].validate((valid) => {
          if (valid) { 
            this.$confirm('是否提交数据', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              // “修改”
              if (this.isEdit) { 
                // value=[商品类型id,商品属性id]，但是存在数据库里面只要  商品属性id
                this.productCate.productAttributeIdList = this.getProductAttributeIdList();   // 获取选中的筛选商品属性
                updateProductCate(this.$route.query.id, this.productCate).then(response => {  // 传给后端分类id和商品分类DTO（含一条商品分类信息加上筛选商品属性id列表PmsProductCategoryDTO）
                  this.$message({
                    message: '修改成功',
                    type: 'success',
                    duration: 1000
                  });
                  this.$router.back();
                });
              } else {
              // “添加”
              // 处理筛选属性的选择value.  因为选择的value=[商品类型id,商品属性id],但是存在数据库里面只要商品属性id
                // console.log(this.filterProductAttrList); 筛选前
                this.productCate.productAttributeIdList = this.getProductAttributeIdList();
                //console.log(this.productCate.productAttributeIdList); 筛选后，只需要商品属性
                createProductCate(this.productCate).then(response => {       //createProductCate请求后端——>PmsProductCategoryController.java
                  this.$refs[formName].resetFields();
                  this.resetForm(formName);
                  this.$message({
                    message: '提交成功',
                    type: 'success',
                    duration: 1000
                  });
                });
              }
            });

          } else {
            this.$message({
              message: '验证失败',
              type: 'error',
              duration: 1000
            });
            return false;
          }
        });
      },
      resetForm(formName) {
        this.$refs[formName].resetFields();
        this.productCate = Object.assign({}, defaultProductCate);
        this.getSelectProductCateList();
        this.filterProductAttrList = [{
          value: []
        }];
      },
      removeFilterAttr(productAttributeId) {
        if (this.filterProductAttrList.length === 1) {
          this.$message({
            message: '至少要留一个',
            type: 'warning',
            duration: 1000
          });
          return;
        }
        var index = this.filterProductAttrList.indexOf(productAttributeId);
        if (index !== -1) {
          this.filterProductAttrList.splice(index, 1)
        }
      },
      handleAddFilterAttr() {
        if (this.filterProductAttrList.length === 3) {
          this.$message({
            message: '最多添加三个',
            type: 'warning',
            duration: 1000
          });
          return;
        }
        this.filterProductAttrList.push({
          value: null,
          key: Date.now()
        });
      }
    },
    filters: {
      filterLabelFilter(index) {
        if (index === 0) {
          return '筛选属性：';
        } else {
          return '';
        }
      }
    }
  }
</script>

<style scoped>

</style>
