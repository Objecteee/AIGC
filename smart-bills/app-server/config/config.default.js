/* eslint-disable no-undef */
/* eslint valid-jsdoc: "off" */

/**
 * @param {Egg.EggAppInfo} appInfo app info
 */
module.exports = appInfo => {
  /**
   * built-in config
   * @type {Egg.EggAppConfig}
   **/
  const config = exports = {};

  // use for cookie sign key, should change to your own and keep security
  config.keys = appInfo.name + '_1753098354389_2427';

  // add your middleware config here
  config.middleware = [];
  config.security={
    csrf:{
      enable:false,
      ignoreJSON:true
    },
    domainWhiteList:['*']
  }
  // 加密
  config.jwt={
    secret: process.env.JWT_SECRET || 'zheshiyigebukenengbeipojiedemiyao-1311022959',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h', // 支持 '24h', '7d', '30d' 等格式
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' // 刷新token过期时间
  }
  //数据库配置
  exports.sequelize={
    dialect:'mysql',
    host:'localhost',
    port:3306,
    database:'zhangben',
    username:'root',
    password:'1234',
    timezone: '+08:00', // 强制使用东八区时区
    define:{
        timestamps: false,  // 禁用自动时间戳
        paranoid: false,    // 禁用软删除
        underscored: false, // 禁用下划线命名
        freezeTableName: true
    }
  }

  // add your user config here
  const userConfig = {
    // myAppName: 'egg',
  };

  return {
    ...config,
    ...userConfig,
  };
};
