/**
 * 开发环境配置文件,运行npm run dev时会自动读取该文件内容
 */
'use strict'  // 使用严格模式, 不能使用未声明的变量
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')

module.exports = merge(prodEnv, {
  NODE_ENV: '"development"',
  BASE_API: '"http://localhost:8099"'  // 接口地址,request.js中会用到
})

