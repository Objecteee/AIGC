/* eslint-disable no-undef */
'use strict';
const Service = require('egg').Service;

class UserService extends Service {
  async getUserByName(username) {
    try {
      const result = await this.ctx.model.User.findOne({
        where: { username }
      });
      return result;
    } catch(error) {
      console.log(error);
      return null;
    }
  }
  async register(user) {
    const{ctx}=this
    try {
      // orm
      // sequelize
      const result = await ctx.model.User.create(user);
      return result;
    } catch(error) {
      console.log(error);
      return null;
    }
  }
  async editUserInfo(username,signature){
    const{ctx}=this
    try {
      const user=await this.getUserByName(username);
      if(!user){
        ctx.status=404;
        return null;
      }
      let result=await user.update({
        signature
      });
      return result;
    } catch (error) {
      ctx.status=500;
      return null;
    }
  }
}

module.exports = UserService;