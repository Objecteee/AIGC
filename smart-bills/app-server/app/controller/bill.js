/* eslint-disable no-undef */
'use strict';

const Controller = require('egg').Controller;

class BillController extends Controller {
  // 获取账单列表
  async list() {
    const { ctx } = this;
    
    try {
      // 从认证信息中获取用户ID
      const userId = ctx.user.id;
      // 从查询参数中获取月份
      const month = ctx.query.month;
      
      if (!month) {
        ctx.body = {
          code: 400,
          message: '缺少month参数'
        };
        return;
      }
      
      // 校验格式
      if (!/^\d{4}$/.test(month) && !/^\d{4}-\d{2}$/.test(month) && !/^\d{4}-\d{2}-\d{2}$/.test(month)) {
        ctx.body = {
          code: 400,
          message: 'month参数格式错误，应为YYYY或YYYY-MM或YYYY-MM-DD'
        };
        return;
      }
      
      const bills = await ctx.service.bill.getBillList({ userId, month });
      
      ctx.body = {
        code: 200,
        data: bills,
        message: 'success'
      };
    } catch (error) {
      console.error('获取账单列表失败:', error);
      ctx.body = {
        code: 500,
        message: error.message || '服务器内部错误'
      };
    }
  }
  
  // 获取账单汇总
  async summary() {
    const { ctx } = this;
    
    try {
      // 从认证信息中获取用户ID
      const userId = ctx.user.id;
      // 从查询参数中获取月份
      const month = ctx.query.month;
      console.log('month:', month);
      
      if (!month) {
        ctx.body = {
          code: 400,
          message: '缺少month参数'
        };
        return;
      }
      
      if (!/^\d{4}$/.test(month) && !/^\d{4}-\d{2}$/.test(month) && !/^\d{4}-\d{2}-\d{2}$/.test(month)) {
        ctx.body = {
          code: 400,
          message: 'month参数格式错误，应为YYYY或YYYY-MM或YYYY-MM-DD'
        };
        return;
      }
      
      const summary = await ctx.service.bill.getBillSummary({ userId, month });
      
      ctx.body = {
        code: 200,
        data: summary,
        message: 'success'
      };
    } catch (error) {
      console.error('获取账单汇总失败:', error);
      ctx.body = {
        code: 500,
        message: error.message || '服务器内部错误'
      };
    }
  }

  // 获取每日总结
  async dailySummary() {
    const { ctx } = this;

    try {
      // 从认证信息中获取用户ID
      console.log(ctx.user,'//////////////////')
      const userId = ctx.user.id;

      if (!userId) {
        ctx.status = 401;
        ctx.body = {
          code: 401,
          message: '用户未认证'
        };
        return;
      }

      // 从查询参数中获取月份
      const month = ctx.query.month;

      if (!month) {
        ctx.body = {
          code: 400,
          message: '缺少month参数'
        };
        return;
      }

      if (!/^\d{4}$/.test(month) && !/^\d{4}-\d{2}$/.test(month) && !/^\d{4}-\d{2}-\d{2}$/.test(month)) {
        ctx.body = {
          code: 400,
          message: 'month参数格式错误，应为YYYY或YYYY-MM或YYYY-MM-DD'
        };
        return;
      }

      const dailySummary = await ctx.service.bill.getDailySummary({ userId, month });

      ctx.body = {
        code: 200,
        data: dailySummary,
        message: 'success'
      };
    } catch (error) {
      console.error('获取每日总结失败:', error);
      ctx.body = {
        code: 500,
        message: error.message || '服务器内部错误'
      };
    }
  }

  // 新增账单
  async addBill() {
    const { ctx } = this;
    try {
      const userId = ctx.user.id;
      const { amount, date, pay_type, remark = '', type_id, type_name } = ctx.request.body;
      if (!amount || !date || !pay_type || !type_id || !type_name) {
        ctx.body = {
          code: 400,
          message: '参数不完整',
        };
        return;
      }
      await ctx.service.bill.addBill({
        user_id: userId,
        amount,
        date,
        pay_type,
        remark,
        type_id,
        type_name,
      });
      ctx.body = {
        code: 200,
        message: '添加成功',
      };
    } catch (error) {
      ctx.body = {
        code: 500,
        message: '服务器错误',
        error: error.message,
      };
    }
  }

  // 删除账单
  async deleteBill() {
    const { ctx } = this;
    try {
      const userId = ctx.user.id;
      const { id } = ctx.request.body;
      if (!id) {
        ctx.body = { code: 400, message: '缺少账单ID' };
        return;
      }
      await ctx.service.bill.deleteBill(id, userId);
      ctx.body = { code: 200, message: '删除成功' };
    } catch (error) {
      ctx.body = { code: 500, message: error.message || '删除失败' };
    }
  }
}



module.exports = BillController;