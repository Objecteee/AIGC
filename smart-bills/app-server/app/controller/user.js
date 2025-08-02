/* eslint-disable no-undef */
'use strict'
//严格模式
const Controller = require('egg').Controller;
const defaultAvatar='https://p6-passport.byteacctimg.com/img/user-avatar/48ee7ba73db3b518ca4c1be6cce077d5~140x140.awebp'
const bcrypt=require('bcryptjs');  //单向加密
// 继承 基类

class UserController extends Controller {
  async register(){
    // 解析请求头 username password
    const { ctx } = this;
    const {username,password}=ctx.request.body;
    // 校验参数
    if(!username || !password){
        ctx.body={
          code:400,
          message:'用户名或者密码不能为空'
        }
        return;
    }
    // 检索数据库 username 是否存在
    const userInfo=await ctx.service.user.getUserByName(username);
    console.log(userInfo,'////////////////////');
    if(userInfo&&userInfo.id){
      ctx.body={
        code:400,
        msg:'账户已经被注册，重新输入',
        data:null
      }
      return;
    }
    const hashPassword=await bcrypt.hash(password,10);
    console.log(hashPassword,'hashPassword');
    const result=await ctx.service.user.register({
      username,
      password:hashPassword,
      avatar:defaultAvatar,
      ctime:+new Date(),
      signature:'这个家伙很懒，什么都没有留下',
    })
    if(result){
      ctx.body={
        code:200,
        msg:'注册成功',
        data:null
      }
    }else{
      ctx.body={
        code:500,
        msg:'注册失败',
        data:null
      }
    }
    // 不存在，插入数据库
    // 返回结果
  }
  // 登录方法，颁发双Token
  async login(){
    // 参数
    const {ctx,app}=this;
    const {username,password}=ctx.request.body;
    if(!username||!password){
      ctx.body={
        code:400,
        msg:'用户名或密码不能为空',
        data:null
      }
      return;
    }
    const userInfo=await ctx.service.user.getUserByName(username);
    if(!userInfo||!userInfo.id){
      ctx.body={
        code:400,
        msg:'用户不存在',
        data:null
      }
      return;
    }
    const isPasswordValid=await bcrypt.compare(password,userInfo.password);
    if(userInfo&&!isPasswordValid){
      ctx.body={
        code:400,
        msg:'密码错误',
        data:null
      }
      return;
    }
    // jwt给用户颁发双Token 一个accessToken 一个refreshToken
    const token = app.jwt.sign({
      id: userInfo.id,
      username: userInfo.username,
      type: 'access'
    }, app.config.jwt.secret, { 
      expiresIn: app.config.jwt.expiresIn 
    });
    
    // 生成refresh token
    const refreshToken = app.jwt.sign({
      id: userInfo.id,
      username: userInfo.username,
      type: 'refresh'
    }, app.config.jwt.secret, { 
      expiresIn: app.config.jwt.refreshExpiresIn 
    });
    // 提取需要返回的用户信息
    const userData = {
      id: userInfo.id,
      username: userInfo.username,
    };
    ctx.body = {
      code: 200,
      msg: '登录成功',
      data: {
        token,
        refreshToken,
        expiresIn: app.config.jwt.expiresIn,
        user:userData
      }
    }
  }
  // 刷新token的方法
  async refreshToken() {
    const { ctx, app } = this;
    const { refreshToken } = ctx.request.body;

    if (!refreshToken) {
      ctx.body = { code: 400, message: 'refreshToken不能为空' };
      return;
    }

    try {
      const decoded = app.jwt.verify(refreshToken, app.config.jwt.secret);
      if (decoded.type !== 'refresh') {
        ctx.body = { code: 401, message: '无效的refresh token' };
        return;
      }
      // 生成新的access token
      const newAccessToken = app.jwt.sign(
        { id: decoded.id, username: decoded.username, type: 'access' },
        app.config.jwt.secret,
        { expiresIn: app.config.jwt.expiresIn }
      );
      // 生成新的refresh token
      const newRefreshToken = app.jwt.sign(
        { id: decoded.id, username: decoded.username, type: 'refresh' },
        app.config.jwt.secret,
        { expiresIn: app.config.jwt.refreshExpiresIn }
      );
      ctx.body = {
        code: 200,
        message: 'token刷新成功',
        data: {
          accessToken: newAccessToken,
          refreshToken: newRefreshToken,
          expiresIn: app.config.jwt.expiresIn
        }
      };
    } catch (err) {
      ctx.body = { code: 401, message: 'refresh token无效或已过期' };
    }
  }
  async editSignature() { // 签名
    const { ctx } = this;
    console.log(ctx.user,'//////////////////')
    if (!ctx.user) {
      ctx.body = {
        code: 401,
        msg: '用户未登录',
        data: null,
      };
      return;
    }
    const { signature } = ctx.request.body;
    if (!signature) {
      ctx.body = {
        code: 400,
        message: '签名不能为空',
        data: null,
      }
      return;
    }
    try { 
      const result=await ctx.service.user.editUserInfo(
      ctx.user.username,
      signature
      );
      ctx.body={
        code:200,
        message:'修改成功',
      }
    } catch (error) {
      ctx.body = {
        code: 500,
        message: '修改失败',
        data: null
      }
    }

  }
  async getUserInfo() { 
    const {ctx}=this;
    if(!ctx.user){
      ctx.body={
        code:401,
        message:'请先登录',
        data:null
      }
      return;
    }
    try{
      const result=await ctx.service.user.getUserByName(ctx.user.username);
      ctx.body={
        code:200,
        msg:'获取成功',
        data:result
      }
    }catch(error){
      ctx.body={
        code:500,
        message:'获取用户信息失败',
        data:null
      }
    }
    
  }
}

module.exports = UserController;