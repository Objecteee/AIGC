import React, { useState } from 'react';
import { DatePicker } from 'antd-mobile';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import s from './style.module.less';

const DateTimeSelector = ({ value, onChange }) => {
  const [visible, setVisible] = useState(false);

  // value: 字符串 'YYYY-MM-DD HH:mm:ss'
  const dateValue = value ? new Date(value.replace(/-/g, '/')) : new Date();

  const handleConfirm = (val) => {
    // 转成字符串格式
    const formatted = dayjs(val).format('YYYY-MM-DD HH:mm:ss');
    onChange && onChange(formatted);
    setVisible(false);
  };

  const formatDisplayValue = (dateStr) => {
    if (!dateStr) return '请选择时间';
    return dayjs(dateStr).format('YYYY-MM-DD HH:mm:ss');
  };

  return (
    <div className={s.dateTimeSelector}>
      <div 
        className={s.display}
        onClick={() => setVisible(true)}
      >
        <span className={s.displayText}>
          {formatDisplayValue(value)}
        </span>
        <span className={s.displayIcon}>📅</span>
      </div>
      
      <DatePicker
        visible={visible}
        value={dateValue}
        onConfirm={handleConfirm}
        onCancel={() => setVisible(false)}
        precision="second"
        title="选择日期时间"
        confirmText="确定"
        cancelText="取消"
      />
    </div>
  );
};

DateTimeSelector.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func,
};

export default DateTimeSelector;