import { useState, useEffect } from "react";

function TaskList() {
    const [tasks, setTasks] = useState(() => {
        const savedData = localStorage.getItem("makoto_tasks");
        if (savedData) {
            return JSON.parse(savedData);
        } else {
            return [];
        }
    });
    const [inputValue, setInputValue] = useState("");

    useEffect(() => {
        localStorage.setItem("makoto_tasks", JSON.stringify(tasks));
    }, [tasks]);

    const handleAddTask = () => {
        if (inputValue.trim() === "") return;
        const newTask = { id: Date.now(), text: inputValue };
        setTasks([...tasks, newTask]);
        setInputValue("");
    };

    const handleDeleteTask = (id) => {
        const updatedTasks = tasks.filter((task) => task.id !== id);
        setTasks(updatedTasks);
    };

    const handleToggleComplete = (id) => {
        const updatedTasks = tasks.map((task) => {
            if (task.id === id) {
                return { ...task, completed: !task.completed };
            }

            return task;
        });
        setTasks(updatedTasks);
    };

    return (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">📋</span> 我的待办清单
            </h3>
            <div className="flex gap-3 mb-6">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="输入要添加的新任务..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <button
                    onClick={handleAddTask}
                    className="px-5 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
                >
                    + 添加任务
                </button>
            </div>

            <ul className="space-y-3">
                {tasks.map((task) => (
                    <li
                        key={task.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        <span
                            onClick={() => handleToggleComplete(task.id)}
                            className="cursor-pointer flex-1 flex items-center text-lg"
                        >
                            <span className="mr-3 text-xl">
                                {task.completed ? "✅ " : "⬜ "}
                            </span>
                            <span
                                className={
                                    task.completed
                                        ? "line-through text-gray-400"
                                        : "text-gray-700"
                                }
                            >
                                {task.text}
                            </span>
                        </span>
                        <button
                            onClick={() => handleDeleteTask(task.id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded-md transition-colors"
                        >
                            ❌ 删掉
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TaskList;
