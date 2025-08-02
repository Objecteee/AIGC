const COZE_API_URL = 'https://api.coze.cn/open_api/v2/chat';
const COZE_API_KEY = 'pat_4Kd4OmXhOGxcu1WVSneY8nwCVt2c14iT2OCSaiPMAvLg2NUQ6orJJgeN1CwZBTPT';
const COZE_AGENT_ID = '7532775651963568138';

// type: 'add' | 'delete', billData: 账单对象, userId: 当前用户id
export async function syncCozeUserBills(type, billData, user_id) {
  const dataWithUser = { ...billData, user_id };
  let msg = '';
  if (type === 'add') {
    msg = `把下面的信息添加到数据库\n${JSON.stringify(dataWithUser, null, 2)}`;
  } else if (type === 'delete') {
    msg = `把下面的信息从数据库删除\n${JSON.stringify(dataWithUser, null, 2)}`;
  } else {
    throw new Error('syncCozeUserBills type must be add or delete');
  }

  await fetch(COZE_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${COZE_API_KEY}`,
    },
    body: JSON.stringify({
      bot_id: COZE_AGENT_ID,
      user: 'sync-user',
      query: msg,
    }),
  });
}