// src/App.jsx
import Header from "./Header";
import Counter from "./Counter";
import TaskList from "./TaskList";

// 1. 定义一个组件 (其实就是个函数)
function App() {
    // 2. 这里是可以写 JS 代码的地方
    // const name = "Guang";

    // 3. 返回一段看起来像 HTML 的东西 (这叫 JSX)
    return (
        // <div className="container">
        //     <Header title="Makoto 的React 练习场地" />
        //     <TaskList />
        //     <Counter />
        //     <Counter />
        // </div>
        // bg-blue-100 是浅蓝色背景，min-h-screen 是全屏高度，flex 让内容居中
        <div className="bg-blue-100 min-h-screen flex justify-center p-10">
            <TaskList />
        </div>
    );
}

// 4. 导出这个组件，给 main.jsx 用
export default App;
