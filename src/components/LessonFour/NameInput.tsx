import { useState } from "react";

function NameInput() {
    const[name, setName] = useState('');

    return (
        <>
            <input type="text" placeholder="Введіть ім'я" onChange={(event) => setName(event.target.value)}/>
            <p>Привіт, {name}</p>
       </>
    );
}

export default NameInput;