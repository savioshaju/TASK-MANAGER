import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    _id: null,
    name: null,
    email: null,

    token: null,

    isLoggedIn: false,
  },
  reducers: {
    login: (state, action) => {
      const { _id, name, token, email } = action.payload;
      state._id = _id;
      state.name = name;
      state.token = token;

      state.isLoggedIn = true;
      state.email = email;
    },
    logout: (state) => {
      state._id = null;
      state.name = null;
      state.token = null;
      state.isLoggedIn = false;
      state.email = null;
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
