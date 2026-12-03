import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isLoggedin: false,
    isError: null,
    isLoading: true,
  },
  reducers: {
    addUser: (state, action) => {
      (state.user = action.payload),
        (state.isLoggedin = true),
        (state.isError = null);
    },
    removeUser: (state) => {
      state.user = null;
      state.isLoggedin = false;
      state.isError = null;
    },
    finishLoading: (state) => {
      state.isLoading = false;
    },
    setError: (state, action) => {
      state.isError = action.payload;
    },
  },
});

export const { addUser, removeUser, setError, finishLoading } = authSlice.actions;
export default authSlice.reducer;
