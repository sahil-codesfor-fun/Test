// src/api/userApi.js

export const fetchUsers = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then(data => {
          // We'll just return the id and name to match the requirement
          const users = data.map(user => ({
            id: user.id,
            name: user.name
          }));
          resolve(users);
        })
        .catch(error => {
          reject(error);
        });
    }, 2000); // 2-second delay
  });
};