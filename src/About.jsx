function About() {
    return (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">关于我</h2>
            <div className="space-y-4 text-gray-600">
                <p>
                    你好！我是<strong>Makoto</strong>
                </p>
                <p>这是我独立开发并部署的第一个 React 现代 Web 应用。</p>
                <p>
                    目前正在积极精进前端工程化开发能力，同时也在学习日语和英语，为了成为一名优秀的软件开发工程师。
                </p>
            </div>
        </div>
    );
}

export default About;
