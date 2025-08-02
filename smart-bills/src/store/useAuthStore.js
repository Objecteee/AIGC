import { create } from 'zustand';

// 1. 定义zustand的store
const useAuthStore = create((set, get) => ({
  // 认证相关状态
  accessToken: localStorage.getItem('token') || null,
  refreshToken: localStorage.getItem('refreshToken') || null,
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  isAuthenticated: !!localStorage.getItem('token'),

  // 2. 登录：设置token、用户信息，并同步到localStorage
  login: ({ accessToken, refreshToken, user }) => {
    set({
      accessToken,
      refreshToken,
      user,
      isAuthenticated: true,
    });
    localStorage.setItem('token', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(user));
  },

  // 3. 登出：清空状态和localStorage
  logout: () => {
    set({
      accessToken: null,
      refreshToken: null,
      user: null,
      isAuthenticated: false,
    });
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  // 4. 刷新token：只更新accessToken
  updateAccessToken: (accessToken) => {
    set({ accessToken, isAuthenticated: !!accessToken });
    if (accessToken) {
      localStorage.setItem('token', accessToken);
    } else {
      localStorage.removeItem('token');
    }
  },

  // 5. 更新用户信息
  updateUser: (user) => {
    set({ user });
    localStorage.setItem('user', JSON.stringify(user));
  },
}));

export default useAuthStore;