/* eslint-disable react/prop-types */
import React, { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '@/store/useAuthStore';
import axios from '@/utils/axios';
import {getUserInfo} from '@/api'

const ProtectedRoute = ({ children }) => {
  const [isVerifying, setIsVerifying] = useState(true);
  const { isAuthenticated, logout } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    const verifyToken = async () => {
      try {
        if (isAuthenticated) {
          // 请求校验 token 有效性
          getUserInfo();
        }
      } catch (error) {
        if (error.response?.status === 401) {
          // 401 时登出并跳转登录页
          logout();
        }
      } finally {
        setIsVerifying(false);
      }
    };

    verifyToken();
  }, [isAuthenticated, logout]);

  if (isVerifying) {
    // 验证中，可添加加载状态
    return null;
  }

  if (!isAuthenticated) {
    // 未登录或验证失败，跳转到登录页，并记录原始路径
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  // 已登录且验证通过，渲染子组件
  return children;
};

export default ProtectedRoute;