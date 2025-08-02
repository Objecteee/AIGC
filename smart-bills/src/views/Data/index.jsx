import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { getBillSummary, getDailySummary, getBills } from '@/api';
import BillItem from '@/components/BillItem';
import CustomDatePicker from '@/components/DatePicker';
import dayjs from 'dayjs';
import s from './style.module.less';

const Data = () => {
  const [pickerMode, setPickerMode] = useState('month'); // 'year' | 'month' | 'date'
  // currentDate 只用字符串，初始为今天
  const [currentDate, setCurrentDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [trendData, setTrendData] = useState([]);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [error, setError] = useState(null);
  const [dailySummary, setDailySummary] = useState([]);

  // 格式化参数（全部用字符串）
  let queryParam = '';
  if (pickerMode === 'year') {
    queryParam = currentDate.slice(0, 4);
  } else if (pickerMode === 'month') {
    queryParam = currentDate.slice(0, 7);
  } else {
    queryParam = currentDate.slice(0, 10);
  }

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        setError(null);
        const [summaryRes, dailySummaryRes, billsRes] = await Promise.all([
          getBillSummary({ month: queryParam }),
          getDailySummary({ month: queryParam }),
          getBills({ month: queryParam })
        ]);
        setSummary({
          ...summaryRes.data,
          balance: summaryRes.data.income - summaryRes.data.expense
        });
        setTrendData(dailySummaryRes.data || []);
        setDailySummary(dailySummaryRes.data || []);
        const regroupedBills = regroupBillsByLocalDate(billsRes.data);
        setBills(regroupedBills);
      } catch (err) {
        setError('获取数据失败: ' + err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [pickerMode, currentDate]);

  // 重新按本地时区分组账单
  const regroupBillsByLocalDate = (bills) => {
    const grouped = {};
    bills.forEach(day => {
      day.bills.forEach(bill => {
        // bill.date 已经是字符串
        const localDate = bill.date.slice(0, 10);
        if (!grouped[localDate]) {
          grouped[localDate] = { date: localDate, bills: [] };
        }
        grouped[localDate].bills.push(bill);
      });
    });
    return Object.values(grouped).sort((a, b) => b.date.localeCompare(a.date));
  };

  // 饼图类型统计：前端统计各type_name的支出占比
  const expenseMap = {};
  bills.forEach(day => {
    day.bills.forEach(bill => {
      if (bill.pay_type === 1) {
        if (!expenseMap[bill.type_name]) {
          expenseMap[bill.type_name] = 0;
        }
        expenseMap[bill.type_name] += parseFloat(bill.amount);
      }
    });
  });
  const categoryData = Object.entries(expenseMap).map(([typeName, amount]) => ({
    typeName,
    amount
  }));

  // 饼图高亮分类：鼠标悬停高亮，移出取消
  const onPieMouseOver = (params) => {
    setActiveCategory(params.name);
  };
  const onPieMouseOut = () => {
    setActiveCategory(null);
  };

  // 趋势图配置
  const trendOption = {
    title: { text: pickerMode === 'year' ? '月度收支趋势' : pickerMode === 'month' ? '每日收支趋势' : '收支趋势', left: 'center', top: 10, textStyle: { fontSize: 16 } },
    tooltip: { trigger: 'axis' },
    legend: { data: ['收入', '支出'], top: 40 },
    xAxis: { type: 'category', data: trendData.map(i => i.date || i.month) },
    yAxis: { type: 'value' },
    series: [
      {
        name: '收入',
        type: 'line',
        data: trendData.map(i => i.income),
        smooth: true,
        itemStyle: { color: '#4caf50' },
      },
      {
        name: '支出',
        type: 'line',
        data: trendData.map(i => i.expense),
        smooth: true,
        itemStyle: { color: '#f44336' },
      },
    ],
  };

  // 分类统计饼图配置
  const categoryOption = {
    title: { text: '支出类型占比', left: 'center', top: 10, textStyle: { fontSize: 16 } },
    tooltip: { trigger: 'item' },
    legend: { bottom: 0 },
    series: [
      {
        name: '类型',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8, borderColor: '#fff', borderWidth: 2,
          opacity: 1,
        },
        label: { show: false, position: 'center' },
        emphasis: { label: { show: true, fontSize: 18, fontWeight: 'bold' } },
        data: categoryData.map(i => ({
          value: i.amount,
          name: i.typeName,
          itemStyle: i.typeName === activeCategory ? { opacity: 1 } : { opacity: 0.5 }
        })),
      },
    ],
  };

  // 明细列表过滤
  const filteredBills = activeCategory
    ? bills.filter(day => day.bills.some(b => b.type_name === activeCategory))
    : bills;

  // 明细列表渲染
  const renderBillList = () => {
    if (loading) return <div className={s.loading}>加载中...</div>;
    if (!filteredBills.length) return <div className={s.empty}>暂无账单数据</div>;
    return filteredBills.map((item) => {
      // 前端计算该天的收支
      let expense = 0, income = 0;
      (Array.isArray(item.bills) ? item.bills : []).forEach(bill => {
        if (String(bill.pay_type) === '1') expense += parseFloat(bill.amount);
        if (String(bill.pay_type) === '2') income += parseFloat(bill.amount);
      });
      return (
        <div key={String(item.date)} className={s.dailyGroup}>
          <div className={s.dailyBills}>
            <BillItem 
              key={item.date} 
              bill={{ bills: item.bills, date: item.date }} 
              dailySummary={{ expense, income }}
            />
          </div>
        </div>
      );
    });
  };

  return (
    <div className={s.data}>
      <div className={s.header}>
        <div className={s.typeWrap}>
          <select className={s.title} value={pickerMode} onChange={e => setPickerMode(e.target.value)} style={{marginRight: 8}}>
            <option value="year">按年</option>
            <option value="month">按月</option>
            <option value="date">按日</option>
          </select>
          <CustomDatePicker value={currentDate} onChange={setCurrentDate} mode={pickerMode} />
        </div>
      </div>
      <div className={s.summary}>
        <div>收入：<span className={s.income}>{summary.income}</span></div>
        <div>支出：<span className={s.expense}>{summary.expense}</span></div>
        <div>结余：<span className={s.balance}>{summary.balance}</span></div>
      </div>
      <div className={s.chart}>
        <ReactECharts option={trendOption} style={{ height: 260 }} showLoading={loading} />
      </div>
      <div className={s.chart}>
        <ReactECharts 
          option={categoryOption} 
          style={{ height: 260 }} 
          onEvents={{ 'mouseover': onPieMouseOver, 'mouseout': onPieMouseOut }} 
          showLoading={loading} 
        />
      </div>
      <div className={s.billList}>{renderBillList()}</div>
    </div>
  );
};

export default Data;