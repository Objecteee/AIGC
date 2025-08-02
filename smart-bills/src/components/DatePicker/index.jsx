import { useState } from 'react';
import { DatePicker, Popup } from 'zarm';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';

const CustomDatePicker = ({ value, onChange, mode = 'date' }) => {
  const [visible, setVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(value ? value.slice(0, 10) : '');

  // 处理日期选择
  const handleDateOk = (dateObj) => {
    let formatted;
    if (mode === 'year') {
      formatted = dateObj.getFullYear().toString();
    } else if (mode === 'month') {
      formatted = dayjs(dateObj).format('YYYY-MM');
    } else {
      formatted = dayjs(dateObj).format('YYYY-MM-DD');
    }
    setSelectedDate(formatted);
    setVisible(false);
    if (onChange) onChange(formatted);
  };

  // 展示内容
  let displayValue = '';
  if (mode === 'year') {
    displayValue = selectedDate ? selectedDate.slice(0, 4) : '';
  } else if (mode === 'month') {
    displayValue = selectedDate ? selectedDate.slice(0, 7) : '';
  } else {
    displayValue = selectedDate ? selectedDate.slice(0, 10) : '';
  }

  // DatePicker 需要 Date 对象
  let pickerValue = selectedDate && selectedDate instanceof Date === false
    ? new Date(selectedDate)
    : selectedDate || new Date();

  return (
    <>
      <span onClick={() => setVisible(true)} style={{ cursor: 'pointer' }}>
        {displayValue || '请选择日期'}
      </span>
      <Popup
        visible={visible}
        onMaskClick={() => setVisible(false)}
        destroy={false}
        direction="bottom"
      >
        <DatePicker
          visible={visible}
          value={pickerValue}
          mode={mode === 'year' ? 'year' : mode === 'month' ? 'month' : 'date'}
          onOk={handleDateOk}
          onCancel={() => setVisible(false)}
        />
      </Popup>
    </>
  );
};

CustomDatePicker.propTypes = {
  value: PropTypes.string, // 只接受字符串
  onChange: PropTypes.func,
  mode: PropTypes.oneOf(['year', 'month', 'date']),
};

export default CustomDatePicker;