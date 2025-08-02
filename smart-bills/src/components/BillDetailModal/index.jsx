import React from 'react';
import PropTypes from 'prop-types';
import { Popup, Cell, Icon, Button, Toast } from 'zarm';
import dayjs from 'dayjs';
import CustomIcon from '@/components/CustomIcon';
import { deleteBill } from '@/api';
import { syncCozeUserBills } from '@/utils/cozeSync';
import styles from './style.module.less';
import useAuthStore from '@/store/useAuthStore';

const BillDetailModal = ({ visible, onClose, bill, onDeleteSuccess }) => {
  const user = useAuthStore(state => state.user);
  if (!bill) return null;

  const isExpense = bill.pay_type === 1;
  const amountColor = isExpense ? '#FF4D4F' : '#00B578';

  // 删除逻辑
  const handleDelete = async () => {
    if (!window.confirm('确定要删除这条账单吗？')) return;
    try {
      await deleteBill({ id: bill.id });
      await syncCozeUserBills('delete', bill, user?.id);
      Toast.show('删除成功');
      onClose();
      if (onDeleteSuccess) onDeleteSuccess();
    } catch (e) {
      Toast.show(e?.message || '删除失败');
    }
  };

  return (
    <Popup
      visible={visible}
      onMaskClick={onClose}
      direction="bottom"
      animationType="slide-up"
      destroy={false}
      mountContainer={() => document.body}
      className={styles.popupContainer}
    >
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h3 className={styles.modalTitle}>账单详情</h3>
          <Icon 
            type="wrong" 
            onClick={onClose} 
            className={styles.closeIcon} 
          />
        </div>

        <div className={styles.typeSection}>
          <div className={styles.iconWrapper} style={{ backgroundColor: `${amountColor}20` }}>
            <CustomIcon 
              type={bill.type_id ? bill.type_id : 1} 
              className={styles.typeIcon}
              style={{ color: amountColor }}
            />
          </div>
          <span className={styles.typeName}>{bill.type_name}</span>
          <span className={styles.amount} style={{ color: amountColor }}>
            {isExpense ? '-' : '+'}{Number(bill.amount).toFixed(2)}
          </span>
        </div>

        <div className={styles.detailSection}>
          <Cell
            title="时间"
            description={dayjs(bill.date).format('YYYY-MM-DD HH:mm')}
            prefix={<Icon type="time" className={styles.cellIcon} />}
            className={styles.detailCell}
          />
          <Cell
            title="备注"
            description={bill.remark || '无'}
            prefix={<Icon type="text" className={styles.cellIcon} />}
            className={styles.detailCell}
            style={{ borderBottom: 'none' }}
          />
        </div>

        <div className={styles.buttonGroup}>
          <Button
            theme="danger"
            block
            onClick={handleDelete}
            className={styles.copyButton}
          >
            删除账单
          </Button>
          <Button
            block
            onClick={onClose}
            className={styles.closeButton}
          >
            关闭
          </Button>
        </div>
      </div>
    </Popup>
  );
};

BillDetailModal.propTypes = {
  visible: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  bill: PropTypes.object,
  onDeleteSuccess: PropTypes.func,
};

export default BillDetailModal;