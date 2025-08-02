import axios from 'axios';
import {Toast} from 'zarm';
import useAuthStore from '@/store/useAuthStore';

let isRefreshing = false;
// Token刷新期间挂起的请求
let refreshSubscribers = [];

// 刷新token后通知所有挂起的请求
function onRefreshed(newToken) {
  refreshSubscribers.forEach(cb => cb(newToken));
  refreshSubscribers = [];
}

// 添加刷新token的订阅者
function addRefreshSubscriber(cb) {
  refreshSubscribers.push(cb);
}

// 创建axios实例
const instance = axios.create({
    baseURL: '/api',
    withCredentials: true,
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/json'
    }
});

// 请求拦截器 - 动态设置token
instance.interceptors.request.use(
    config => {
      const token = useAuthStore.getState().accessToken;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    error => Promise.reject(error)
  );

// 响应拦截器 - 统一处理401和token刷新
instance.interceptors.response.use(
    res => {
      if (typeof res.data !== 'object') {
        Toast.show('服务端异常！');
        return Promise.reject(res);
      }
      if (res.data.code !== 200) {
        if (res.data.message) {
          Toast.show(res.data.message);
        }
        // 处理401错误 - token过期
        if (res.data.code === 401) {
          const refreshToken = useAuthStore.getState().refreshToken;
          if (refreshToken && res.data.error === 'TOKEN_EXPIRED') {
            // 尝试刷新token
            return refreshAccessToken(refreshToken, res.config);
          } else {
            // 清除本地存储并跳转到登录页
            useAuthStore.getState().logout();
            Toast.show('登录已过期，请重新登录');
            window.location.href = '/login';
          }
        }
        return Promise.reject(res.data);
      }
      return res.data;
    },
    async error => {
      const originalRequest = error.config;
      // 只处理401错误
      if (
        error.response &&
        error.response.status === 401 &&
        !originalRequest._retry
      ) {
        originalRequest._retry = true;
        if (!isRefreshing) {
          isRefreshing = true;
          const refreshToken = useAuthStore.getState().refreshToken;
          try {
            const res = await instance.post('/refresh-token', { refreshToken });
            if (res.code === 200 && res.data && res.data.accessToken) {
              const newToken = res.data.accessToken;
              localStorage.setItem('token', newToken);
              useAuthStore.getState().updateAccessToken(newToken);
              onRefreshed(newToken);
              isRefreshing = false;
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return instance(originalRequest);
            } else {
              useAuthStore.getState().logout();
              Toast.show('登录已过期，请重新登录');
              window.location.href = '/login';
              return Promise.reject(error);
            }
          } catch (e) {
            useAuthStore.getState().logout();
            Toast.show('登录已过期，请重新登录');
            window.location.href = '/login';
            return Promise.reject(error);
          }
        } else {
          // 正在刷新，挂起请求
          return new Promise(resolve => {
            addRefreshSubscriber(token => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(instance(originalRequest));
            });
          });
        }
      }
      Toast.show('网络错误，请稍后重试');
      return Promise.reject(error);
    }
  );

// 刷新token的函数，支持重试原始请求
const refreshAccessToken = async (refreshToken, originalRequest) => {
    try {
      const response = await instance.post('/refresh-token', { refreshToken });
      if (response.code === 200 && response.data && response.data.accessToken) {
        // 更新zustand和本地存储的token
        useAuthStore.getState().updateAccessToken(response.data.accessToken);
        // 重新发起原始请求
        if (originalRequest) {
          originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;
          return instance(originalRequest);
        }
        return response;
      } else {
        useAuthStore.getState().logout();
        Toast.show('登录已过期，请重新登录');
        window.location.href = '/login';
      }
    } catch (refreshError) {
      useAuthStore.getState().logout();
      Toast.show('登录已过期，请重新登录');
      window.location.href = '/login';
    }
  };

export default instance;