import React from 'react'

const Users = () => {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({ name: '', email: '' });

    // Fetch users
    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/users`)
            .then(res => setUsers(res.data))
            .catch(err => console.error(err));
    }, []);

    // Add new user
    const addUser = () => {
        axios.post(`${import.meta.env.VITE_API_URL}/users`, form)
            .then(res => {
                setUsers([...users, res.data]);
                setForm({ name: '', email: '' });
            })
            .catch(err => console.error(err));
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Users</h1>
            {users.map(u => (
                <p key={u.id}>{u.name} - {u.email}</p>
            ))}

            <div className="form-container">

                <input
                    placeholder="Name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                />
                <input
                    placeholder="Email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                />
                <button onClick={addUser}>Add User</button>
            </div>
        </div>
    )
}

export default Users