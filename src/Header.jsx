// src/Header.jsx

// 1. 接收 props 参数
// 这里用了一个叫 "解构赋值" 的写法 ({ title })
// 意思就是：我只想要 props 里的 title 这个属性
function Header({ title }) {

  // 2. 返回 HTML
  return (
    <header>
      {/* 这里的 style 是 React 写内联样式的方法，不用管太多，为了好看一点 */}
      <h1 style={{ color: '#646cff', borderBottom: '2px solid #ddd' }}>
        {title}
      </h1>
    </header>
  );
}

// 3. 导出，让别人能用
export default Header;