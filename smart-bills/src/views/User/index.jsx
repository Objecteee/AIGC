import s from './style.module.less'
import {useState,useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import{
    Cell,Input,Button,Modal,Toast
} from 'zarm'
import { getUserInfo } from '@/api'
import useAuthStore from '@/store/useAuthStore'

const User=()=>{
    const [signature,setSignature]=useState('');
    const [showSignatureModal,setShowSignatureModal]=useState(false);
    const navigate=useNavigate();
    const [user,setUser]=useState({
        username:'admin'
    })
    const logout = () => {
        useAuthStore.getState().logout(); 
        navigate('/login');
        Toast.show('已成功退出登录');
    }
    const fetchUserInfo = async () => {
        try {
          const { data } = await getUserInfo();
          setUser(data);
          // 同步更新store中的用户信息
          useAuthStore.getState().updateUser(data);
        } catch (error) {
          console.error('获取用户信息失败:', error);
          // 错误处理：可跳转到登录页或显示默认信息
          setUser({ username: '未登录用户' });
        }
      }
    useEffect(()=>{
        fetchUserInfo();
    },[])
    return (
    <div className={s.user}>
        <div className={s.user}>
            <div className={s.head}>
                <div className={s.info}>
                    <span>昵称：{user.username}</span>
                    <span>
                        <img 
                        style={{width:30,height:30,verticalAlign:'-10px'}} 
                        src="//s.yezgea02.com/1616032174786/cryptocurrency.png" 
                        alt="" 
                        />
                        <b onClick={()=>setShowSignatureModal(true)}>这个家伙很懒，什么都没有留下</b>
                    </span>
                </div>
                <img 
                src="https://p6-passport.byteacctimg.com/img/user-avatar/48ee7ba73db3b518ca4c1be6cce077d5~140x140.awebp" 
                alt="" 
                className="s.avatar" 
                style={{width:60,height:60,borderRadius:8}}
                />
            </div>

            <div className={s.content}>
                <Cell
                  hasArrow
                  title="用户信息修改"
                  onClick={()=>{navigate('/userInfo')}}
                  icon={<img style={{width:20,verticalAlign:'-7px'}} src="//s.yezgea02.com/1616032174786/cryptocurrency.png"></img>}
                >
                </Cell>
                <Cell
                  hasArrow
                  title="重置密码"
                  onClick={()=>{navigate('/account')}}
                  icon={<img style={{width:20,verticalAlign:'-7px'}} src="//s.yezgea02.com/1616032174786/cryptocurrency.png"></img>}
                >
                </Cell>
                <Cell
                  hasArrow
                  title="关于我们"
                  onClick={()=>{navigate('/about')}}
                  icon={<img style={{width:20,verticalAlign:'-7px'}} src="//s.yezgea02.com/1616032174786/cryptocurrency.png"></img>}
                >
                </Cell>
                
            </div>
            <Button className={s.logout} block theme="danger" onClick={logout}>退出登录</Button>
            <Modal
                visible={showSignatureModal}
                title="标题"
                closable
                onCancel={()=>{setShowSignatureModal(false)}}
                footer={
                    <Button block theme="primary" onClick={()=>{}}>
                        确认
                    </Button>
                }
            >
             <Input 
             maxLength={50}
             type="text"
             row={3}
             value={signature}
             onChange={(value)=>{setSignature(value)}}
             placeholder="请输入个性签名"
             />
            </Modal>
        </div>
    </div>
    )
}
export default User;