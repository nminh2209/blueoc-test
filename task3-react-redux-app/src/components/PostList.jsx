import React from 'react';
import { useSelector } from 'react-redux';
import './PostList.css';

function PostList() {
  // get posts from redux store
  const posts = useSelector(state => state.posts);

  // show loading if no posts yet
  if (posts.length === 0) {
    return <div>Loading...</div>;
  }

  // render list of posts
  return (
    <div className="post-list">
      <h2>Posts</h2>
      {posts.map((post) => (
        <div key={post.id} className="post-item">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default PostList;
