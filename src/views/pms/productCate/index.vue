<!--“商品分类”的界面-->
<template>
  <div class="app-container">
    <el-card class="operate-container" shadow="never">   <!--el开头的就是Element组件-->
      <i class="el-icon-tickets" style="margin-top: 5px"></i>
      <span style="margin-top: 5px">数据列表</span>
      <el-button
        class="btn-add"
        @click="handleAddProductCate()"
        size="mini">
        添加
      </el-button>
    </el-card>
    <div class="table-container">
      <el-table ref="productCateTable"
                style="width: 100%"
                :data="list" 
                v-loading="listLoading" border>
        <!--以下是一列一列的数据-->
        <el-table-column label="编号" width="100" align="center"> 
          <template slot-scope="scope">{{scope.row.id}}</template>
        </el-table-column>
        <el-table-column label="分类名称" align="center">
          <template slot-scope="scope">{{scope.row.name}}</template>
        </el-table-column>
        <el-table-column label="级别" width="100" align="center">
          <template slot-scope="scope">{{scope.row.level | levelFilter}}</template>
        </el-table-column>
        <el-table-column label="商品数量" width="100" align="center">
          <template slot-scope="scope">{{scope.row.productCount }}</template>
        </el-table-column>
        <el-table-column label="数量单位" width="100" align="center">
          <template slot-scope="scope">{{scope.row.productUnit }}</template>
        </el-table-column>
        <el-table-column label="导航栏" width="100" align="center">
          <template slot-scope="scope">
            <!--el-switch就是滑动开关的组件,handleNavStatusChange根据组件变化向后端发生Ajax请求，改变导航栏状态-->
            <el-switch           
              @change="handleNavStatusChange(scope.$index, scope.row)"
              :active-value="1"
              :inactive-value="0"
              v-model="scope.row.navStatus">
            </el-switch>
          </template>
        </el-table-column>
        <el-table-column label="是否显示" width="100" align="center">
          <template slot-scope="scope">
            <el-switch
              @change="handleShowStatusChange(scope.$index, scope.row)"
              :active-value="1"
              :inactive-value="0"
              v-model="scope.row.showStatus">
            </el-switch>
          </template>
        </el-table-column>
        <el-table-column label="排序" width="100" align="center">
          <template slot-scope="scope">{{scope.row.sort }}</template>
        </el-table-column>
        <el-table-column label="设置" width="200" align="center">
          <template slot-scope="scope">
            <el-button
              size="mini"
              :disabled="scope.row.level | disableNextLevel"
              @click="handleShowNextLevel(scope.$index, scope.row)">查看下级
            </el-button>
            <!-- <el-button
              size="mini"
              @click="handleTransferProduct(scope.$index, scope.row)">转移商品
            </el-button> -->
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template slot-scope="scope">
            <el-button
              size="mini"
              @click="handleUpdate(scope.$index, scope.row)">编辑
            </el-button>
            <el-button
              size="mini"
              type="danger"
              @click="handleDelete(scope.$index, scope.row)">删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="pagination-container">
      <!--分页显示-->
      <el-pagination
        background
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        layout="total, sizes,prev, pager, next,jumper"
        :page-size="listQuery.pageSize"
        :page-sizes="[5,10,15]"
        :current-page.sync="listQuery.pageNum"
        :total="total">
      </el-pagination>
    </div>
  </div>
</template>

<script>
// 把所有的ajax请求 都统一封装到api文件夹下的js文件中
  import {fetchList,deleteProductCate,updateShowStatus,updateNavStatus} from '@/api/productCate'

  export default {
    name: "productCateList",
    data() {
      return {
        list: null,
        total: null,
        listLoading: true,
        listQuery: {
          pageNum: 1,
          pageSize: 5
        },
        parentId: 0
      }
    },
    created() {               // 初始化，也是最开始执行的访问后端的函数
      this.resetParentId();   // 获取当前ID，看看是一级分类还是二级分类
      this.getList();         // getList 去后端查询数据
    },
    watch: {                  // 监听器：这里监听$route的变化，一旦变化就执行函数
      $route(route) {
        this.resetParentId();
        this.getList(); // 重新获取列表数据
      }
    },
    methods: {
      resetParentId(){
        this.listQuery.pageNum = 1;
        // 是不是通过 查看下级 按钮跳转过来，是的话是要传递query.parentId的
        if (this.$route.query.parentId != null) {
          // 是的话，就拿到上级主键作为parentId 就可以获得二级分类
          this.parentId = this.$route.query.parentId;
        } else {
          this.parentId = 0;        //不是“查看下级”跳来的，是create()初始化来的，返回级数为0.
        }
      },
      handleAddProductCate() {      //点击“添加”后跳转到这个函数，返回一个url地址（跳转组件，同时push到router记录中去，这样就可以返回)  ——>index.js——>@/views/pms/productCate/add.vue
        this.$router.push('/pms/addProductCate');  // 根据路由配置文件index.js，先找到父路由pms，再找到子路由addProductCate，从而跳转到添加商品分类的组件
      },
      getList() {
        this.listLoading = true;
        fetchList(this.parentId, this.listQuery).then(response => {
          //请求后端——>fetchList——>@/utlis/productCate.js——>@/utlis/request.js——>axios;
          //后端：PmsProductCategoryController.java(控制器)——>PmsProductCategoryService.java(仅声明)——>PmsProductCategoryServiceImpl.java(wrapper实现SQL)
          this.listLoading = false;
          this.list = response.data.list;    // 接收的是list数据
          this.total = response.data.total;  // 总数量
        });
      },
      handleSizeChange(val) {
        this.listQuery.pageNum = 1;
        this.listQuery.pageSize = val;
        this.getList();
      },
      handleCurrentChange(val) {
        this.listQuery.pageNum = val;
        this.getList();
      },
      handleNavStatusChange(index, row) {    //滑动开关“导航栏是否显示” 的函数
        let data = new URLSearchParams();
        let ids=[];
        ids.push(row.id)  // 当前id，就是这条数据的索引id，这里把它变为数组，便于以后拓展批量修改的功能，目前数组中只有一个id
        data.append('ids',ids);
        data.append('navStatus',row.navStatus);//切换之后的状态，1或0
        updateNavStatus(data).then(response=>{ 
          //调用这个方法请求后端，请求后端——>updateNavStatus——>@/utlis/productCate.js——>@/utlis/request.js——>axios;
          //传入的参数是data，也即ids数组和row.navStatus状态。后端->PmsProductCategoryController.java(控制器)->PmsProductCategoryService.java(仅声明)->PmsProductCategoryServiceImpl.java(实现SQL)
          this.$message({         //成功则显示弹窗
            message: '修改成功',
            type: 'success',
            duration: 1000        //一秒后弹窗消失
          });
        });
      },
      handleShowStatusChange(index, row) { //这个后端似乎没有实现，实现套路和handleNavStatusChange方法一样（260122 已实现）
        let data = new URLSearchParams();
        let ids=[];
        ids.push(row.id)
        data.append('ids',ids);
        data.append('showStatus',row.showStatus);
        updateShowStatus(data).then(response=>{
          this.$message({
            message: '修改成功',
            type: 'success',
            duration: 1000
          });
        });
      },
      handleShowNextLevel(index, row) {
        // index传入的当前商品的索引，例如“衣服”显示在网页的第一行，index就是0；row就是这一行的对象
        // this.$router.push 设置当前路由地址  说白了就是设置当前URL  ,同时加入到访问历史中以便回退。$route在watch{}里面被实时监听，依次调用resetParentId()重置商品id和getlist()去后端查询数据
        // query 传递数据到跳转的组件中 ： this.$router.query.parentId获取当前级数，这个级数this.resetParentId()获取
        // row.id就是第一级父对象的主键id，有了这个id就可以查第二级子对象的数据有哪些
        console.log(row);
        this.$router.push({path: '/pms/productCate', query: {parentId: row.id}})  // $route的变化会被watch监听到，从而调用resetParentId()和getList()；它会跳转页面，根据index.js的路由配置，想找到父路由pms，然后再找到子路由productCate，从而显示当前组件component: () => import('@/views/pms/productCate/index')
      },
      handleTransferProduct(index, row) {
        console.log('handleAddProductCate');
      },
      handleUpdate(index, row) {
        this.$router.push({path:'/pms/updateProductCate',query:{id:row.id}}); //传入当前要编辑数据的id，跳转组件，handleUpdate——>index.js——>@./productCate/updata.vue——>..
      },
      handleDelete(index, row) {
        this.$confirm('是否要删除该品牌', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          deleteProductCate(row.id).then(response => { //删除操作，请求后端 ，这里的row.id是当前要删除的商品的主键id
            this.$message({
              message: '删除成功',
              type: 'success',
              duration: 1000
            });
            this.getList();
          });
        });
      }
    },
    filters: {
      levelFilter(value) {
        if (value === 0) {
          return '一级';
        } else if (value === 1) {
          return '二级';
        }
      },
      disableNextLevel(value) {
        if (value === 0) {
          return false;
        } else {
          return true;
        }
      }
    }
  }
</script>

<style scoped>

</style>
