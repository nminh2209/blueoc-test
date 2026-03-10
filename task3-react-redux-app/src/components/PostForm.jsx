import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPost } from '../actions/postActions';
import './PostForm.css';

function PostForm() {
  // state for form fields
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // check if fields are filled
    if (!title || !body) {
      alert('Please fill all fields');
      return;
    }

    // create post object
    const post = {
      title: title,
      body: body,
      userId: 1
    };

    // dispatch action to add post
    dispatch(addPost(post));
    
    // clear form
    setTitle('');
    setBody('');
  };

  return (
    <div className="post-form">
      <h2>Add New Post</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label>Body:</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
        <button type="submit">Add Post</button>
      </form>
    </div>
  );
}

export default PostForm;
