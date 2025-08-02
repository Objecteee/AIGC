import React,{useEffect,useState} from 'react';
// 前后端分离  前端独立路由功能
import{
 // BrowserRouter as Router,
 // as 是es6的语法，起别名，后面可以用Router代替BrowserRouter
 Routes,// 一组路由
 Route,  // 一个路由
 useLocation// 获取当前路径
} from 'react-router-dom';
import routes from './router';
import {ConfigProvider} from 'zarm'
import NavBar from "./components/NavBar"
//import 'zarm/dist/zarm.css' // vite-plugin-style-import 自动导入css,而且会自动压缩css
import s from './app.module.less'; //css->js
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  const [showNav,setShowNav]=useState(false);
  const needNav=['/','/data','/user','/chatbot'];
  const {pathname}=useLocation();

  useEffect(()=>{
    // 获取当前路径，判断当前路径是包含在needNav中，如果包含在needNav中，就显示导航栏，否则不显示
    setShowNav(needNav.includes(pathname))
  },[pathname])

  return (
    <ConfigProvider>
       <div className={s.app}>
       <Routes>
        {routes.map(route => {
          // 只有 /login 不需要登录，其它都加守卫
          const needAuth = route.path !== '/login';
          const Element = route.component;
          return (
            <Route
              key={route.path}
              path={route.path}
              element={
                needAuth
                  ? <ProtectedRoute><Element /></ProtectedRoute>
                  : <Element />
              }
            />
          );
        })}
      </Routes>
          <NavBar showNav={showNav}/>
       </div>
    </ConfigProvider>
  );
}