const FETCH_POSTS_REQUEST = "posts/fetchRequest";
const FETCH_POSTS_SUCCESS = "posts/fetchSuccess";
const FETCH_POSTS_FAILURE = "posts/fetchFailure";

const initialState = {
  posts: [],
  loading: false,
  error: null,
};

export const fetchPosts = () => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_POSTS_REQUEST,
    });

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();

      dispatch({
        type: FETCH_POSTS_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: FETCH_POSTS_FAILURE,
        payload: error.message,
      });
    }
  };
};

const postsReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_POSTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_POSTS_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: action.payload,
      };

    case FETCH_POSTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default postsReducer;