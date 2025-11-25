import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Table.css';

const Table = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
      let { data } = await axios.get("https://dummyjson.com/users");
      setUsers(data.users);
    
  }
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container">
      <h2>User Table</h2>
      <table border="2" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Maid Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Phone</th>
            <th>User Name</th>
            <th>Password</th>
            <th>Birthdate</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.firstName}</td>
              <td>{item.lastName}</td>
              <td>{item.maidName}</td>
              <td>{item.age}</td>
              <td>{item.gender}</td>
              <td>{item.email}</td>
              <td>{item.phone}</td>
              <td>{item.username}</td>
              <td>{item.password}</td>
              <td>{item.birthdate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
