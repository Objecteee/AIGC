import PropTypes from 'prop-types'
import s from './style.module.less'
import CustomIcon from '@/components/CustomIcon'
import { Cell } from 'zarm'
import dayjs from 'dayjs';
import { typeMap } from '@/utils/billType';

// 从父组件接收bill和dailySummary两个参数
const BillItem = ({ bill, dailySummary, onBillClick }) => {
    const handleClick = (item) => {
        if (onBillClick) onBillClick(item);
    }
    // 从dailySummary中获取真实的收入和支出数据，如果没有则默认为0
    const dailyExpense = dailySummary?.expense || 0;
    const dailyIncome = dailySummary?.income || 0;

    return (
        <div className={s.item}>
            <div className={s.headerDate}>
                <div className={s.date}>{bill.date}</div>
                <div className={s.money}>
                    <span>
                        <img 
                            src="//s.yezgea02.com/1615953405599/zhi%402x.png" 
                            alt="支" 
                        />
                        {/* 使用真实的支出数据 */}
                        <span>￥{dailyExpense.toFixed(2)}</span>
                    </span>
                    <span>
                        <img 
                            src="//s.yezgea02.com/1615953405599/shou%402x.png" 
                            alt="收" 
                        />
                        {/* 使用真实的收入数据 */}
                        <span>￥{dailyIncome.toFixed(2)}</span>
                    </span>
                </div>
            </div>
            {
                bill && bill.bills.length && bill.bills.map(item => (
                    <Cell
                        className={s.bill}
                        key={item.id}
                        onClick={() => handleClick(item)}
                        title={
                            <>
                                <CustomIcon
                                    className={s.itemIcon}
                                    type={item.type_id ? typeMap[item.type_id].icon : 1}
                                />
                                <span>{item.type_name}</span>
                            </>
                        }
                        description={
                            (
                                <span style={{ color: item.pay_type === 1 ? 'red' : '#39be77' }}>
                                    {`${item.pay_type === 1 ? '-' : '+'}${item.amount}`}
                                </span>
                            )
                        }
                        help={<div>{dayjs(item.date).format('HH:mm')}</div>}
                    >
                    </Cell>
                ))
            }
        </div>
    )
}

// 更新PropTypes验证，添加dailySummary的验证
BillItem.propTypes = {
    bill: PropTypes.shape({
        date: PropTypes.string.isRequired,
        bills: PropTypes.arrayOf(PropTypes.object).isRequired
    }).isRequired,
    dailySummary: PropTypes.shape({
        expense: PropTypes.number,
        income: PropTypes.number
    }),
    onBillClick: PropTypes.func,
};

export default BillItem;
