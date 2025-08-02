/* eslint-disable no-undef */
// eslint-disable-next-line no-undef
const Controller = require('egg').Controller;

class UploadController extends Controller {
  async index() {
    const { ctx,app } = this;
    try{
        let user_id;
        const token = ctx.request.header.authorization;
        const decode=app.jwt.verify(token,app.config.jwt.secret);
        if(!decode) return;
        console.log(decode);    
        user_id=decode.id;
        ctx.body={
            code:200,
            message:'上传成功',
            data:decode
        }
    }catch(err){
        ctx.body={
            code:401,
            message:'上传失败',
            data:err
        }
    }
    
  }
}
module.exports = UploadController;
