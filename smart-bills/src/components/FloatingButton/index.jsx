import { useNavigate } from 'react-router-dom'
import s from './style.module.less';

const FloatingButton = () => {
    const navigate = useNavigate();
  const handleClick = () => {
    // 跳转到新增账单页面
    navigate('/add-bill');
  };

  return (
    <div className={s.floatingButton} onClick={handleClick}>
      <span className={s.plusIcon}>+</span>
    </div>
  );
};

export default FloatingButton;