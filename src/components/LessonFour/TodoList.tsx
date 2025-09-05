import { useState } from "react";

function TodoList() {
    const [todos, setTodos] = useState<string[]>([]);

    return (
        <>
            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>{todo}</li>
                ))}
            </ul>
            <button onClick={() => setTodos([...todos, 'Нове завдання'])}>Додати завдання</button>
        </>
    );
}

export default TodoList;