import Home from '@/views/Home'
import Data from '@/views/Data'
import User from '@/views/User'
import Login from '@/views/Login'
import UserInfo from '@/views/UserInfo'
import AddBill from '@/views/AddBill'
import ChatBot from '@/views/ChatBot'

const routes = [
  {
    path: '/',
    component: Home,
  },
  {
    path: '/data',
    component: Data,
  },
  {
    path: '/user',
    component: User,

  },
  {
    path: '/login',
    component: Login,
  },
  {
    path: '/userinfo',
    component: UserInfo,
  },
  {
    path: '/add-bill',
    component: AddBill,
  },
  {
    path: '/chatbot',
    component: ChatBot,
  },
]
export default routes;