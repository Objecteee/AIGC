/* eslint-disable no-undef */
'use strict'
// 中间件处理函数
// 闭包
module.exports = (secret) => {
    return async function jwtErr(ctx, next) {
        let token = ctx.request.header.authorization;
        let decode;
        if (token && token.startsWith('Bearer ')) {
            token = token.slice(7); // 移除"Bearer
        }
        
        if (token != 'null' && token) {
            try {
                decode = ctx.app.jwt.verify(token, secret);
                ctx.user=decode;
                await next();
            } catch (err) {
                ctx.status = 401;
                ctx.body = {
                    code: 401,
                    message: 'token失效或过期 请先登录'
                }
            }
        } else {
            ctx.status = 401;
            ctx.body = {
                code: 401,
                message: 'token不存在'
            }
        }
    }
}
