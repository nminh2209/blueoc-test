import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchPosts } from './actions/postActions';
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import './App.css';

function App() {
  const dispatch = useDispatch();

  // fetch posts when app loads
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <div className="app">
      <h1>Posts Management</h1>
      <PostForm />
      <PostList />
    </div>
  );
}

export default App;
