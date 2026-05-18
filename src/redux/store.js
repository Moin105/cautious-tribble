import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import userReducer from './slices/userSlice';
import usersReducer from './slices/usersSlice';
import todosReducer from './slices/todosSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    user: userReducer,
    users: usersReducer,
    todos: todosReducer,
  },
});

export default store;
