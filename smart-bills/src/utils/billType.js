// 修复分类数据，确保pay_type正确对应支出(1)和收入(2)
export const typeMap = {
    // 支出类型 (pay_type: 1)
    1: { icon: 'canyin', name: '餐费', pay_type: 1, group: '餐饮' },
    2: { icon: 'fushi', name: '服饰', pay_type: 1, group: '服饰' }, // 修复分组错误
    3: { icon: 'jiaotong', name: '交通', pay_type: 1, group: '出行交通' },
    4: { icon: 'riyong', name: '日用', pay_type: 1, group: '日常支出' },
    5: { icon: 'gouwu', name: '购物', pay_type: 1, group: '日常支出' },
    6: { icon: 'xuexi', name: '学习', pay_type: 1, group: '日常支出' },
    7: { icon: 'yiliao', name: '医疗', pay_type: 1, group: '日常支出' },
    8: { icon: 'lvxing', name: '旅行', pay_type: 1, group: '休闲娱乐' },
    9: { icon: 'renqing', name: '人情', pay_type: 1, group: '其他支出' },
    10: { icon: 'qita', name: '其他支出', pay_type: 1, group: '其他支出' },
    
    // 收入类型 (pay_type: 2)
    11: { icon: 'gongzi', name: '工资', pay_type: 2, group: '主要收入' }, // 优化分组
    12: { icon: 'jiangjin', name: '奖金', pay_type: 2, group: '主要收入' },
    13: { icon: 'zhuanzhang', name: '转账', pay_type: 2, group: '其他收入' },
    14: { icon: 'licai', name: '理财收入', pay_type: 2, group: '投资收入' },
    15: { icon: 'tuikuang', name: '退款', pay_type: 2, group: '其他收入' },
    16: { icon: 'qita', name: '其他收入', pay_type: 2, group: '其他收入' },
  };