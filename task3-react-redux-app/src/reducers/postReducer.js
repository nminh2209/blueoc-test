import { FETCH_POSTS, ADD_POST } from '../actions/postActions';

// initial state
const initialState = {
  posts: [],
  loading: false
};

// reducer function
const postReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_POSTS:
      // store all posts from API
      return {
        ...state,
        posts: action.payload,
        loading: false
      };
    case ADD_POST:
      // add new post to beginning of array
      return {
        ...state,
        posts: [action.payload, ...state.posts]
      };
    default:
      return state;
  }
};

export default postReducer;
