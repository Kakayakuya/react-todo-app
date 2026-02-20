import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount( count + 1);
    }

    return (
        <div>
            <h2 style={{textAlign: 'center', marginTop: '20px'}}>当前计数：{count}</h2>
            <button onClick={handleClick}>点击 +1</button>
        </div>
    );
}

export default Counter;