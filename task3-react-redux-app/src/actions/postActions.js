// action types
export const FETCH_POSTS = 'FETCH_POSTS';
export const ADD_POST = 'ADD_POST';

// fetch all posts from API
export const fetchPosts = () => {
  return function(dispatch) {
    // call the API
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(posts => {
        // send posts to reducer
        dispatch({
          type: FETCH_POSTS,
          payload: posts
        });
      });
  };
};

// add a new post
export const addPost = (post) => {
  return function(dispatch) {
    // POST request to API
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(post)
    })
      .then(res => res.json())
      .then(newPost => {
        // add new post to store
        dispatch({
          type: ADD_POST,
          payload: newPost
        });
      });
  };
};
