/* eslint-disable no-undef */
/**
 * @param {Egg.Application} app - egg application
 */
// commonjs 模块 路由模块
module.exports = app => {
  // app 是整个的后端应用
  // router 是路由
  // controller 控制器
  const { router, controller, middleware } = app;
  const _jwt=middleware.jwtErr(app.config.jwt.secret)

  router.post('/register', controller.user.register);
  router.post('/login', controller.user.login);
  // 刷新token
  router.post('/refresh-token', controller.user.refreshToken);
  router.post('/upload', _jwt,controller.upload.index); //上传文件
  // patch 部分修改资源  put 完全替换文件
  router.patch('/user/signature', _jwt,controller.user.editSignature); 
  router.get('/user/getUserInfo', _jwt,controller.user.getUserInfo);
   // 账单相关路由
  router.get('/bills', _jwt, controller.bill.list);        // 获取账单列表
  router.get('/bills/summary', _jwt, controller.bill.summary); // 获取账单汇总
  router.get('/bills/daily-summary', _jwt, controller.bill.dailySummary); // 新增路由
  router.post('/bills/add', _jwt, controller.bill.addBill); // 新增账单
  router.post('/bills/delete', _jwt, controller.bill.deleteBill); // 删除账单
};
