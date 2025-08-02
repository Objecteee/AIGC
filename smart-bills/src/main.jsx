import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'lib-flexible/flexible'
import 'zarm/es/style/css'  
import 'antd-mobile/bundle/style.css'  
import './index.css'
import {
  BrowserRouter as Router
} from'react-router-dom'

// 兼容 React 18 的警告
const root = createRoot(document.getElementById('root'));
root.render(
    <Router>
        <App/>
    </Router>
)
