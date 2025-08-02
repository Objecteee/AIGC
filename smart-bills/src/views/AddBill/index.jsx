import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Toast, Radio, Input } from 'zarm';
import dayjs from 'dayjs';
import { addBill } from '@/api';
import { syncCozeUserBills } from '@/utils/cozeSync';
import { typeMap } from '@/utils/billType';
import CustomIcon from '@/components/CustomIcon';
import DateTimeSelector from '@/components/DateTimeSelector';
import useDebounce from '@/hooks/useDebounce';
import s from './style.module.less';
import useAuthStore from '@/store/useAuthStore';

const payTypeOptions = [
  { label: '支出', value: 1 },
  { label: '收入', value: 2 },
];

const AddBill = () => {
  const navigate = useNavigate();
  const user = useAuthStore(state => state.user);
  const [payType, setPayType] = useState(1);
  const [typeId, setTypeId] = useState(1);
  // 直接用完整字符串
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD HH:mm:ss'));
  const [amount, setAmount] = useState('');
  const [remark, setRemark] = useState('');
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [loading, setLoading] = useState(false);

  const typeList = Object.entries(typeMap).filter(([, v]) => v.pay_type === payType);

  // 数字键盘处理函数
  const handleNumberClick = (num) => {
    if (num === '.') {
      if (amount.includes('.')) return;
      if (amount === '') {
        setAmount('0.');
        return;
      }
    }
    if (num === 'delete') {
      setAmount(amount.slice(0, -1));
      return;
    }
    if (amount.includes('.')) {
      const decimalPart = amount.split('.')[1];
      if (decimalPart && decimalPart.length >= 2) return;
    }
    if (!amount.includes('.')) {
      if (amount.length >= 8) return;
    }
    setAmount(amount + num);
  };

  const handleSubmit = useCallback(async () => {
    if (!typeId) {
      Toast.show('请选择账单类型');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      Toast.show('请输入有效金额');
      return;
    }
    setLoading(true);
    try {
      // 获取类型名称
      const typeName = typeMap[typeId]?.name || '';
      const billObj = {
        type_id: typeId,
        type_name: typeName,
        pay_type: payType,
        amount: parseFloat(amount),
        date,
        remark,
      };
      await addBill(billObj);
      await syncCozeUserBills('add', billObj, user?.id);
      Toast.show('添加成功');
      setAmount('');
      setRemark('');
      setDate(dayjs().format('YYYY-MM-DD HH:mm:ss'));
    } catch (e) {
      Toast.show(e?.message || '添加失败');
    } finally {
      setLoading(false);
    }
  }, [typeId, amount, payType, date, remark, user?.id]);

  // 使用防抖包装提交函数，延迟500ms，防止重复提交
  const { debouncedFn: debouncedSubmit } = useDebounce(handleSubmit, 500, {
    immediate: false,
    leading: false,
    trailing: true
  });

  return (
    <div className={s.addBillWrap}>
      <div className={s.header}>
        <button className={s.backButton} onClick={() => navigate('/')}>
          <CustomIcon type="arrow-left" />
        </button>
        <h1 className={s.title}>记一笔</h1>
      </div>
      <div className={s.content}>
        <div className={s.payTypeTabs}>
          <Radio.Group
            type="button"
            value={payType}
            onChange={val => {
              setPayType(val);
              const firstType = typeList[0]?.[0];
              setTypeId(Number(firstType));
            }}
          >
            {payTypeOptions.map(opt => (
              <Radio key={opt.value} value={opt.value} className={s.tab}>
                {opt.label}
              </Radio>
            ))}
          </Radio.Group>
        </div>
        {/* 日期时间选择区域 */}
        <div className={s.dateSection}>
          <DateTimeSelector value={date} onChange={setDate} />
        </div>
        <div className={s.amountSection}>
          <h3 className={s.sectionTitle}>金额</h3>
          <div 
            className={s.amountDisplay}
            onClick={() => setShowKeyboard(true)}
          >
            <span className={s.currencySymbol}>¥</span>
            <span className={s.amountText}>
              {amount || '0.00'}
            </span>
          </div>
        </div>
        <div className={s.typeSection}>
          <h3 className={s.sectionTitle}>选择分类</h3>
          <div className={s.typeGrid}>
            {typeList.map(([id, info]) => (
              <div
                key={id}
                className={`${s.typeItem} ${typeId === Number(id) ? s.active : ''}`}
                onClick={() => setTypeId(Number(id))}
              >
                <div className={s.typeIconWrapper}>
                  <CustomIcon type={info.icon} className={s.typeIcon} />
                </div>
                <span className={s.typeName}>{info.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={s.remarkSection}>
          <h3 className={s.sectionTitle}>备注</h3>
          <Input
            className={s.remarkDisplay}
            placeholder="添加备注..."
            value={remark}
            onChange={setRemark}
            rows={2}
            type="textarea"
          />
        </div>
      </div>
      {/* 数字键盘遮罩层 */}
      {showKeyboard && (
        <div className={s.keyboardOverlay} onClick={() => setShowKeyboard(false)}>
          <div className={s.keyboard} onClick={(e) => e.stopPropagation()}>
            <div className={s.keyboardRow}>
              <button className={s.key} onClick={() => handleNumberClick('1')}>1</button>
              <button className={s.key} onClick={() => handleNumberClick('2')}>2</button>
              <button className={s.key} onClick={() => handleNumberClick('3')}>3</button>
              <button className={s.key} onClick={() => handleNumberClick('delete')}>
                <CustomIcon type="delete" />
              </button>
            </div>
            <div className={s.keyboardRow}>
              <button className={s.key} onClick={() => handleNumberClick('4')}>4</button>
              <button className={s.key} onClick={() => handleNumberClick('5')}>5</button>
              <button className={s.key} onClick={() => handleNumberClick('6')}>6</button>
              <button className={s.key} onClick={() => handleNumberClick('0')}>0</button>
            </div>
            <div className={s.keyboardRow}>
              <button className={s.key} onClick={() => handleNumberClick('7')}>7</button>
              <button className={s.key} onClick={() => handleNumberClick('8')}>8</button>
              <button className={s.key} onClick={() => handleNumberClick('9')}>9</button>
              <button className={s.key} onClick={() => handleNumberClick('.')}>.</button>
            </div>
          </div>
        </div>
      )}
      {/* 提交按钮 */}
      <div className={s.buttonContainer}>
        <Button 
          block 
          theme="primary" 
          loading={loading} 
          onClick={debouncedSubmit}
          className={s.submitButton}
          disabled={loading}
        >
          保存
        </Button>
      </div>
    </div>
  );
};

export default AddBill;