import { useState, useEffect } from "react";
import s from './style.module.less';
import { Icon } from 'zarm';
import BillItem from "@/components/BillItem";
import FloatingButton from "@/components/FloatingButton";
import { getBills, getBillSummary, getDailySummary } from '@/api';
import CustomDatePicker from '@/components/DatePicker';
import dayjs from 'dayjs'; // 导入 dayjs
import BillDetailModal from '@/components/BillDetailModal';

const Home = () => {
  const [bills, setBills] = useState([]);
  const [summary, setSummary] = useState({ expense: 0, income: 0 });
  const [dailySummary, setDailySummary] = useState([]); // 添加 dailySummary 状态
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // currentDate 只用字符串，初始为今天
  const [currentDate, setCurrentDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [pickerMode, setPickerMode] = useState('date'); // 'year' | 'month' | 'date' | 'datetime'
  const [detailVisible, setDetailVisible] = useState(false);
  const [currentBill, setCurrentBill] = useState(null);

  // 账单刷新函数提取到外部
  const fetchBillData = async () => {
    try {
      setLoading(true);
      let queryParam = '';
      if (pickerMode === 'year') {
        queryParam = currentDate.slice(0, 4);
      } else if (pickerMode === 'month') {
        queryParam = currentDate.slice(0, 7);
      } else {
        queryParam = currentDate.slice(0, 10);
      }
      const [billsRes, summaryRes, dailySummaryRes] = await Promise.all([
        getBills({ month: queryParam }),
        getBillSummary({ month: queryParam }),
        getDailySummary({ month: queryParam })
      ]);
      const regroupedBills = regroupBillsByLocalDate(billsRes.data);
      setBills(regroupedBills);
      setSummary(summaryRes.data);
      setDailySummary(dailySummaryRes.data);
    } catch (err) {
      setError('获取数据失败: ' + err.message);
      console.error('API请求错误:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBillData();
  }, [currentDate, pickerMode]);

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

  // 处理日期选择
  const handleDateChange = (dateStr) => {
    setCurrentDate(dateStr);
  };

  // 将每日汇总数据转换为日期键值对
  const dailySummaryMap = dailySummary.reduce((acc, day) => {
    acc[day.date] = day;
    return acc;
  }, {});

  // 渲染账单分组
  const renderBillGroups = () => {
    let showBills = bills;
    if (pickerMode === 'date') {
      const selectedDate = currentDate.slice(0, 10);
      showBills = bills.filter(item => item.date === selectedDate);
    }
    return showBills.map((item) => (
      <BillItem
        key={item.date}
        bill={item}
        dailySummary={dailySummaryMap[item.date]}
        onBillClick={bill => {
          setCurrentBill(bill);
          setDetailVisible(true);
        }}
      />
    ));
  };

  return (
    <div className={s.home}>
      <div className={s.header}>
        <div className={s.dataWrap}>
          <span className={s.expense}>总支出:<b>${summary.expense.toFixed(2)}</b></span>
          <span className={s.income}>总收入:<b>${summary.income.toFixed(2)}</b></span>
        </div>
        <div className={s.typeWrap}>
          <select className={s.title} value={pickerMode} onChange={e => setPickerMode(e.target.value)} style={{marginRight: 8}}>
              <option value="year">按年</option>
              <option value="month">按月</option>
              <option value="date">按日</option>
            </select>
          <div className={s.right}>
            <CustomDatePicker value={currentDate} onChange={handleDateChange} mode={pickerMode} />
          </div>
        </div>
      </div>

      <div className={s.contentWrap}>
        {loading ? (
          <div className={s.loading}>加载中...</div>
        ) : error ? (
          <div className={s.error}>{error}</div>
        ) : bills.length === 0 ? (
          <div className={s.empty}>本月暂无账单数据</div>
        ) : (
          renderBillGroups()
        )}
      </div>
      <FloatingButton />
      <BillDetailModal
        visible={detailVisible}
        bill={currentBill}
        onClose={() => setDetailVisible(false)}
        onDeleteSuccess={() => {
          setDetailVisible(false);
          fetchBillData();
        }}
      />
    </div>
  );
};

export default Home;