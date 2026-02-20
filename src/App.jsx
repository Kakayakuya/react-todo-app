// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Header from "./Header";
import Counter from "./Counter";
import TaskList from "./TaskList";
import About from "./About";

// 1. 定义一个组件 (其实就是个函数)
function App() {
    // 2. 这里是可以写 JS 代码的地方
    // const name = "Guang";

    // 3. 返回一段看起来像 HTML 的东西 (这叫 JSX)
    return (
        <Router>
            <div className="bg-blue-100 min-h-screen flex flex-col items-center p-10">
                <nav className="mb-8 flex gap-6 bg-white px-8 py-3 rounded-full shadow-md">
                    <Link
                        to="/"
                        className="text-blue-600 font-bold hover:text-blue-800 transition-colors"
                    >
                        📋 任务清单
                    </Link>
                    <Link
                        to="/about"
                        className="text-blue-600 font-bold hover:text-blue-800 transition-colors"
                    >
                        🌟 关于我
                    </Link>
                </nav>
                <Routes>
                    <Route path="/" element={<TaskList />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </div>
        </Router>
    );
}

// 4. 导出这个组件，给 main.jsx 用
export default App;
