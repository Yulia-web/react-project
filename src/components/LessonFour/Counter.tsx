import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <>
            <button onClick={() => setCount(count + 1)}>Додати</button>
            <button onClick={() => setCount(count - 1)}>Відняти</button>
            <p>Кількість: {count}</p>
        </>
    );
}

export default Counter;