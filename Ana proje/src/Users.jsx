import { useEffect, useState } from "react";
import api from "./api";

function Users() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        api.get("/users")
            .then(response => {
                setUsers(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);

    return (
        <div>
            <h1>Kullanıcılar</h1>

            {users.map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}

export default Users;