// 进度条组件，便于复用
// text        谁的进度条
// percentage  进度条的百分比
// 数据由父组件管理，单向数据流
export default function Progress({ text, percentage }) {
  // 1.es6解构
  // 2.这是 ES6 中的空值合并运算符 ?? 的写法。
  // 这个运算符的作用是：当左侧的值为 null 或 undefined 时，返回右侧的值，否则返回左侧的值。
  // 3.``字符串模板
  // {'width': `${percentage}%`}、{`${percentage.toFixed(2)}%`}
  percentage = percentage ?? 0;
  // 加括号是因为要返回一个jsx整体
  return (
    <div className="progress-container">
      <div className='progress-bar' style={{ 'width': `${percentage}%` }}>{text} ({`${percentage.toFixed(2)}%`})</div>
    </div>
  );
}
