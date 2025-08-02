import React,{useState, useEffect} from 'react';
import s from './style.module.less'; //css->js
import{TabBar}from 'zarm';
//有哪些类型
import PropTypes from 'prop-types'
import {useNavigate, useLocation} from 'react-router-dom';
import  CustomIcon from '@/components/CustomIcon';

//react 风格 原生js 函数式编程
// props
const NavBar=({showNav})=>{
    const location = useLocation();
    const [activeKey,setActiveKey]=useState(location.pathname);
    const navigateTo=useNavigate();
    
    // 监听路由变化，更新激活状态
    useEffect(() => {
        setActiveKey(location.pathname);
    }, [location.pathname]);
    
    const changeTab=(path)=>{
        setActiveKey(path);
        navigateTo(path);
    }
    return(
        <TabBar className={s.tab} visible={showNav} activeKey={activeKey} onChange={changeTab}>
            <TabBar.Item itemKey="/" title="账单" icon={<CustomIcon type="zhangdan" />} />
            <TabBar.Item itemKey="/data" title="统计" icon={<CustomIcon type="tongji"/>} />
            <TabBar.Item itemKey="/chatbot" title="收支分析" icon={<CustomIcon type="zhanghao"/>} />
            <TabBar.Item itemKey="/user" title="我的" icon={<CustomIcon type="wode"/>} />
        </TabBar>
    )
}
// react 申明组件类型
// 给对象添加一个propTypes属性，里面是一个对象，对象的属性是组件的属性，值是属性的类型
NavBar.propTypes={
    showNav:PropTypes.bool
}

export default NavBar;