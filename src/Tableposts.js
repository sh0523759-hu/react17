import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Table.css';

const Tableposts = () => {
  const [users, setposts] = useState([]);

  const fetchposts = async () => {
      let { data } = await axios.get("https://dummyjson.com/posts");
      setposts(data.posts);
    
  }
  useEffect(() => {
    fetchposts();
  }, []);

  return (
    <div className="container">
      <h2>Posts Table</h2>
      <table border="2" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Reactions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.body}</td>
            <td>
                Likes: {item.reactions.likes}, Dislikes: {item.reactions.dislikes}
            </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Tableposts;
