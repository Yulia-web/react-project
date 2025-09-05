function UserInfo() {
    const user = {
        name: 'Julia',
        age: 23,
        city: 'Lviv'
    };

    return (
        <>
         <h2>Інформація про користувача</h2>
         <p>Ім’я: {user.name}</p>
         <p>Вік: {user.age}</p> 
         <p>Місто: {user.city}</p>
        </>
    );
}

export default UserInfo;