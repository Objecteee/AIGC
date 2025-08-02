import React, { useState } from 'react';
import { Button, Message, Toast } from 'zarm';
import s from './style.module.less';
import useCozeAPI from '@/hooks/useCozeAPI';
import useAuthStore from '@/store/useAuthStore';

const ChatBot = () => {
  const [input, setInput] = useState('');
  const [syncEnabled, setSyncEnabled] = useState(false); // 控制是否同步个人账单
  const {
    messages,
    loading,
    sendMessage,
    clearChatHistory,
    msgListRef,
  } = useCozeAPI();
  const user = useAuthStore(state => state.user);

  // 手动同步账单摘要

  const handleSend = () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    // 根据同步状态决定是否在消息中带上用户ID
    const messageToSend = syncEnabled 
      ? userMessage + `id:${user?.id}` 
      : userMessage;
    sendMessage(messageToSend, userMessage); // 传递完整消息和显示内容
    setInput('');
  };

  const handleClearChat = () => {
    clearChatHistory();
    Toast.show({ content: '聊天记录已清空' });
  };

  // 切换同步个人账单功能
  const handleToggleSync = () => {
    console.log('按钮被点击，当前状态:', syncEnabled);
    const newState = !syncEnabled;
    setSyncEnabled(newState);
    console.log('新状态:', newState);
    
    if (!syncEnabled) {
      Toast.show({ content: '同步账单功能已开启' });
    } else {
      Toast.show({ content: '同步账单功能已关闭' });
    }
  };



  return (
    <div className={s.chatbotWrap}>
      <div className={s.header}>
        <span>账单智能分析</span>
        <div className={s.headerButtons}>
          <Button 
            size="xs" 
            theme={syncEnabled ? "primary" : "default"}
            onClick={handleToggleSync} 
            style={{ marginLeft: 8 }}
            className={syncEnabled ? s.syncButtonActive : s.syncButton}
            title={syncEnabled 
              ? "同步账单功能已开启，小财回答会基于您的账单数据，相应的响应时间会略微延长" 
              : "点击开启同步账单功能，小财回答会基于您的账单数据"
            }
          >
            同步个人账单
          </Button>
          <Button size="xs" theme="danger" onClick={handleClearChat} style={{ marginLeft: 8 }}>清空记录</Button>
        </div>
      </div>
      <div className={s.msgList} ref={msgListRef}>
        {messages.length === 0 && (
          <div className={s.emptyGuide}>欢迎使用账单智能分析助手，直接提问吧！</div>
        )}
        {messages.map((msg, idx) => (
          <Message
            key={idx}
            theme={msg.role === 'user' ? 'primary' : 'default'}
            direction={msg.role === 'user' ? 'rtl' : 'ltr'}
            className={s.msgItem}
          >
            {msg.content}
          </Message>
        ))}
        {loading && (
          <div className={s.thinkingContainer}>
            <div className={s.thinkingBubble}>
              <div className={s.thinkingDots}>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className={s.thinkingText}>小财正在思考中...</span>
            </div>
          </div>
        )}
      </div>
      <div className={s.inputBar}>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="请输入您的问题..."
          disabled={loading}
          rows={1}
          className={s.textarea}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <Button
          theme="primary"
          onClick={handleSend}
          loading={loading}
          disabled={loading || !input.trim()}
        >
          发送
        </Button>
      </div>
    </div>
  );
};

export default ChatBot;