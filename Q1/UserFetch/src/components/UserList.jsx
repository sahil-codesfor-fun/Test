// src/components/UserList.jsx

import React from 'react';
import useFetch from '../hooks/useFetch';
import { fetchUsers } from '../api/userApi';

const UserList = () => {
  const { data: users, loading, error } = useFetch(fetchUsers);

  if (loading) {
    return <div className="loading">Loading users... ⌛</div>;
  }

  if (error) {
    return <div className="error">Error: {error.message} 🚫</div>;
  }

  return (
    <div className="user-list-container">
      <h1>User List</h1>
      <ul className="user-list">
        {users.map(user => (
          <li key={user.id} className="user-item">
            <span className="user-name">👤 {user.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;