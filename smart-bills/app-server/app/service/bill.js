/* eslint-disable no-undef */
'use strict';

const Service = require('egg').Service;
const { Op } = require('sequelize'); // 导入 Op

class BillService extends Service {
  /**
   * 获取账单列表
   * @param {Object} params - 查询参数
   * @param {number} params.userId - 用户ID
   * @param {string} params.month - 月份 (YYYY-MM)
   * @returns {Array} 按日期分组的账单列表
   */
  async getBillList({ userId, month }) {
    const { ctx, app } = this;
    const Op = app.Sequelize.Op;

    let startDate, endDate;
    if (/^\d{4}$/.test(month)) { // 年
      startDate = `${month}-01-01 00:00:00`;
      endDate = `${parseInt(month) + 1}-01-01 00:00:00`;
    } else if (/^\d{4}-\d{2}$/.test(month)) { // 月
      startDate = `${month}-01 00:00:00`;
      // 计算下个月
      const [y, m] = month.split('-').map(Number);
      const nextMonth = m === 12 ? `${y + 1}-01` : `${y}-${(m + 1).toString().padStart(2, '0')}`;
      endDate = `${nextMonth}-01 00:00:00`;
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(month)) { // 日
      startDate = `${month} 00:00:00`;
      endDate = `${month} 23:59:59`;
    } else {
      throw new Error('日期格式错误');
    }

    // 查询账单
    const bills = await ctx.model.Bill.findAll({
      where: {
        user_id: userId,
        date: {
          [Op.gte]: startDate,
          [Op.lte]: endDate
        }
      },
      order: [[ 'date', 'DESC' ]]
    });

    // 按日期分组
    const result = {};
    bills.forEach(bill => {
      // 直接用字符串截取日期部分
      const dateStr = bill.date instanceof Date ? bill.date.toISOString().split('T')[0] : String(bill.date).slice(0, 10);
      if (!result[dateStr]) {
        result[dateStr] = { date: dateStr, bills: [] };
      }
      result[dateStr].bills.push({
        id: bill.id,
        amount: bill.amount.toString(),
        date: bill.date, // 返回完整的时间戳用于显示
        pay_type: bill.pay_type,
        remark: bill.remark,
        type_id: bill.type_id,
        type_name: bill.type_name
      });
    });

    return Object.values(result);
  }

  /**
   * 获取账单汇总数据
   * @param {Object} params - 查询参数
   * @param {number} params.userId - 用户ID
   * @param {string} params.month - 月份 (YYYY-MM)
   * @returns {Object} 收支汇总数据
   */
  async getBillSummary({ userId, month }) {
    const { ctx, app } = this;
    const Op = app.Sequelize.Op;

    let startDate, endDate;
    if (/^\d{4}$/.test(month)) { // 年
      startDate = `${month}-01-01 00:00:00`;
      endDate = `${parseInt(month) + 1}-01-01 00:00:00`;
    } else if (/^\d{4}-\d{2}$/.test(month)) { // 月
      startDate = `${month}-01 00:00:00`;
      // 计算下个月
      const [y, m] = month.split('-').map(Number);
      const nextMonth = m === 12 ? `${y + 1}-01` : `${y}-${(m + 1).toString().padStart(2, '0')}`;
      endDate = `${nextMonth}-01 00:00:00`;
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(month)) { // 日
      startDate = `${month} 00:00:00`;
      endDate = `${month} 23:59:59`;
    } else {
      throw new Error('日期格式错误');
    }

    // 按收支类型分组汇总
    const result = await ctx.model.Bill.findAll({
      attributes: [
        'pay_type',
        [app.Sequelize.fn('SUM', app.Sequelize.col('amount')), 'total']
      ],
      where: {
        user_id: userId,
        date: {
          [Op.gte]: startDate,
          [Op.lte]: endDate
        }
      },
      group: [ 'pay_type' ]
    });

    // 格式化结果
    const summary = {
      expense: 0,
      income: 0
    };

    result.forEach(item => {
      const total = parseFloat(item.get('total'));
      if (item.pay_type === 1) {
        summary.expense = total;
      } else if (item.pay_type === 2) {
        summary.income = total;
      }
    });

    return summary;
  }

  /**
   * 获取每日的总支出和收入
   * @param {Object} params - 查询参数
   * @param {number} params.userId - 用户ID
   * @param {string} params.month - 月份 (YYYY-MM)
   * @returns {Array} 每日的总支出和总收入
   */
  async getDailySummary({ userId, month }) {
    const { ctx } = this;
    const Op = ctx.app.Sequelize.Op;

    let startDate, endDate;
    if (/^\d{4}$/.test(month)) { // 年
      startDate = `${month}-01-01 00:00:00`;
      endDate = `${parseInt(month) + 1}-01-01 00:00:00`;
    } else if (/^\d{4}-\d{2}$/.test(month)) { // 月
      startDate = `${month}-01 00:00:00`;
      // 计算下个月
      const [y, m] = month.split('-').map(Number);
      const nextMonth = m === 12 ? `${y + 1}-01` : `${y}-${(m + 1).toString().padStart(2, '0')}`;
      endDate = `${nextMonth}-01 00:00:00`;
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(month)) { // 日
      startDate = `${month} 00:00:00`;
      endDate = `${month} 23:59:59`;
    } else {
      throw new Error('日期格式错误');
    }

    // 按日期分组汇总
    const result = await ctx.model.Bill.findAll({
      attributes: [
        [ctx.app.Sequelize.fn('DATE', ctx.app.Sequelize.col('date')), 'date'],
        [ctx.app.Sequelize.fn('SUM', ctx.app.Sequelize.col('amount')), 'total'],
        'pay_type'
      ],
      where: {
        user_id: userId,
        date: {
          [Op.gte]: startDate,
          [Op.lte]: endDate
        }
      },
      group: ['date', 'pay_type'],
      order: [['date', 'ASC']]
    });

    // 格式化结果
    const dailySummary = {};
    result.forEach(item => {
      // 从 Sequelize 返回的对象中获取数据
      const rawDate = item.get('date');
      // 确保日期格式正确
      const date = typeof rawDate === 'string' ? rawDate : new Date(rawDate).toISOString().split('T')[0];
      if (!dailySummary[date]) {
        dailySummary[date] = { date: date, expense: 0, income: 0 };
      }
      const total = parseFloat(item.get('total'));
      if (item.pay_type === 1) {
        dailySummary[date].expense += total;
      } else if (item.pay_type === 2) {
        dailySummary[date].income += total;
      }
    });

    // 转换为数组并按日期排序
    return Object.values(dailySummary).sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  /**
   * 新增账单
   * @param {Object} billData - 账单数据
   */
  async addBill(billData) {
    const { ctx } = this;
    
    // 如果日期只有 YYYY-MM-DD 格式，自动添加当前时间
    if (billData.date && billData.date.length === 10) {
      const now = new Date();
      const timeStr = now.toTimeString().slice(0, 8); // HH:mm:ss
      billData.date = `${billData.date} ${timeStr}`;
    }
    
    await ctx.model.Bill.create(billData);
  }

  /**
   * 删除账单
   * @param {number} id - 账单ID
   * @param {number} userId - 用户ID
   */
  async deleteBill(id, userId) {
    const { ctx } = this;
    const bill = await ctx.model.Bill.findOne({ where: { id, user_id: userId } });
    if (!bill) throw new Error('账单不存在或无权限');
    await bill.destroy();
    return true;
  }
}

module.exports = BillService;