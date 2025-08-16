import React, { useState } from "react";

const Forum = () => {
  const [posts, setPosts] = useState([
    { user: "Alice", content: "What's the best moisturizer for dry skin?" },
    { user: "Bella", content: "How do you apply winged eyeliner perfectly?" },
  ]);

  const [newPost, setNewPost] = useState("");

  const addPost = () => {
    if(newPost.trim() !== "") {
      setPosts([{ user: "You", content: newPost }, ...posts]);
      setNewPost("");
    }
  };

  return (
    <div>
      <h1>Community Forum</h1>
      <div className="forum-form">
        <input type="text" placeholder="Share your tip..." value={newPost} onChange={(e) => setNewPost(e.target.value)} />
        <button onClick={addPost}>Post</button>
      </div>
      <div className="forum-posts">
        {posts.map((p, idx) => (
          <div className="card" key={idx}>
            <h4>{p.user}</h4>
            <p>{p.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forum;
