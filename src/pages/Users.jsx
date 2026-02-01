import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div className="users-page">
      {/* Header */}
      <div className="users-header">
        <h2>Users Management</h2>
      </div>

      {/* Users Grid */}
      <div className="users-grid">
        {users.map(user => (
          <div className="user-card" key={user.id}>
            <div className="avatar">
              {user.name.charAt(0)}
            </div>

            <h3>{user.name}</h3>
            <p className="email">{user.email}</p>

            <div className="user-info">
              <span>{user.company.name}</span>
              <span>{user.address.city}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;
