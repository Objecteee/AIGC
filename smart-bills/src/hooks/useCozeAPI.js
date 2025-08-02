import { useState, useRef, useEffect } from 'react';

const COZE_API_URL = 'https://api.coze.cn/open_api/v2/chat';
const COZE_API_KEY = 'pat_4Kd4OmXhOGxcu1WVSneY8nwCVt2c14iT2OCSaiPMAvLg2NUQ6orJJgeN1CwZBTPT';
const COZE_AGENT_ID = '7532775651963568138';

export default function useCozeAPI() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const msgListRef = useRef(null);

  // 从本地存储加载聊天记录
  const loadMessagesFromStorage = () => {
    try {
      const savedMessages = localStorage.getItem('chatbot_messages');
      if (savedMessages) {
        const parsedMessages = JSON.parse(savedMessages);
        return parsedMessages;
      }
    } catch (error) {
      console.error('加载聊天记录失败:', error);
    }
    return [{ role: 'bot', content: '您好，我是您的账单分析助手小财，有什么想了解的吗？' }];
  };

  // 保存聊天记录到本地存储
  const saveMessagesToStorage = (newMessages) => {
    try {
      localStorage.setItem('chatbot_messages', JSON.stringify(newMessages));
    } catch (error) {
      console.error('保存聊天记录失败:', error);
    }
  };

  // 从本地存储加载账单摘要
  const loadBillSummaryFromStorage = () => {
    try {
      const savedSummary = localStorage.getItem('chatbot_bill_summary');
      if (savedSummary) {
        return JSON.parse(savedSummary);
      }
    } catch (error) {
      console.error('加载账单摘要失败:', error);
    }
    return null;
  };

  // 保存账单摘要到本地存储
  const saveBillSummaryToStorage = (summary) => {
    try {
      localStorage.setItem('chatbot_bill_summary', JSON.stringify(summary));
    } catch (error) {
      console.error('保存账单摘要失败:', error);
    }
  };

  // 清空聊天记录
  const clearChatHistory = () => {
    try {
      localStorage.removeItem('chatbot_messages');
      localStorage.removeItem('chatbot_bill_summary');
      setMessages([{ role: 'bot', content: '您好，我是您的账单分析助手小财，有什么想了解的吗？' }]);
    } catch (error) {
      console.error('清空聊天记录失败:', error);
    }
  };

  // 自动滚动到底部
  const scrollToBottom = () => {
    if (msgListRef.current) {
      requestAnimationFrame(() => {
        msgListRef.current.scrollTop = msgListRef.current.scrollHeight;
      });
    }
  };

  // 初始化加载数据
  useEffect(() => {
    const savedMessages = loadMessagesFromStorage();
    const savedBillSummary = loadBillSummaryFromStorage();
    
    setMessages(savedMessages);

  }, []);

  // 消息更新时自动滚动并保存
  useEffect(() => {
    scrollToBottom();
    if (messages.length > 0) {
      saveMessagesToStorage(messages);
    }
  }, [messages]);

  // 流式输出时也自动滚动
  useEffect(() => {
    if (loading) {
      const interval = setInterval(scrollToBottom, 100);
      return () => clearInterval(interval);
    }
  }, [loading]);

  // 发送消息（流式输出）
  const sendMessage = async (userInput, displayContent = null) => {
    if (!userInput.trim()) return;
    
    setLoading(true);

    // 构造上下文
    let context = '';

    // 添加用户消息和空的bot消息
    // 如果提供了displayContent，则显示displayContent，否则显示userInput
    const messageToDisplay = displayContent || userInput;
    setMessages(msgs => [
      ...msgs, 
      { role: 'user', content: messageToDisplay },
      { role: 'bot', content: '' }
    ]);

    try {
      const resp = await fetch(COZE_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${COZE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bot_id: COZE_AGENT_ID,
          user: 'test-user',
          query: context ? `${context}\n${userInput}` : userInput,
          stream: true,
        })
      });

      if (!resp.ok) {
        throw new Error(`HTTP error! status: ${resp.status}`);
      }

      if (!resp.body) {
        throw new Error('No response body');
      }

      const reader = resp.body.getReader();
      let botMsg = '';
      let done = false;

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        
        if (value) {
          const chunk = new TextDecoder().decode(value);
          
          chunk.split('\n').forEach(line => {
            if (line.trim() && line.startsWith('data:')) {
              try {
                const jsonStr = line.substring(5).trim();
                if (jsonStr === '[DONE]') {
                  return;
                }
                const event = JSON.parse(jsonStr);
                if (event.event === 'message' && 
                    event.message?.type === 'answer' && 
                    event.message?.content) {
                  botMsg += event.message.content;
                  
                  setMessages(msgs => {
                    const newMsgs = [...msgs];
                    if (newMsgs.length > 0) {
                      newMsgs[newMsgs.length - 1] = { role: 'bot', content: botMsg };
                    }
                    return newMsgs;
                  });
                }
              } catch (parseErr) {
                console.log('Parse error:', parseErr, 'for line:', line);
              }
            }
          });
        }
      }
    } catch (err) {
      console.error('Chat API error:', err);
      setMessages(msgs => {
        const newMsgs = [...msgs];
        if (newMsgs.length > 0) {
          newMsgs[newMsgs.length - 1] = { role: 'bot', content: '机器人服务异常，请稍后再试。' };
        }
        return newMsgs;
      });
    } finally {
      setLoading(false);
      setTimeout(scrollToBottom, 200);
    }
  };

  return {
    messages,
    loading,
    sendMessage,
    clearChatHistory,
    saveBillSummaryToStorage,
    msgListRef,
  };
}
