import axios from '@/utils/axios';

// 所有的请求
// 后端提供接口
export const login=async(username,password)=>
    await axios.post('/login',{username,password})

export const uploadAvatar= async()=>{
    return await axios.post('/upload')
}
export const getUserInfo= async()=>{
    return await axios.get('/user/getUserInfo')
}

export const updateSignature=async(signature)=>{
    return await axios.patch('/user/signature',{signature})
}

/**
 * 获取账单列表
 * @param {Object} params - 查询参数
 * @param {string} params.month - 月份 (YYYY-MM)
 * @returns {Promise<Array>} 按日期分组的账单列表
 */
export const getBills = async(params) => {
  return await axios.get('/bills', { params });
};

/**
 * 获取账单汇总数据
 * @param {Object} params - 查询参数
 * @param {string} params.month - 月份 (YYYY-MM)
 * @returns {Promise<Object>} 收支汇总数据
 */
export const getBillSummary = async(params) => {
  return await axios.get('/bills/summary', { params });
};

/**
 * 获取每日总结数据
 * @param {Object} params - 查询参数
 * @param {string} params.month - 月份 (YYYY-MM)
 * @returns {Promise<Object>} 每日总结数据
 */
export const getDailySummary = async(params) => {
  return await axios.get('/bills/daily-summary', { params });
};

//新增账单接口
export const addBill = (data) => {
  return axios.post('/bills/add', data);
};

// 删除账单接口
export const deleteBill = (data) => {
  return axios.post('/bills/delete', data);
};