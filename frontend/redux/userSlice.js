import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    userData: null,
    selectedUser: null,
    otherUser: [],
    socket:null,
    onlineUser:null,
    searchUser:null
  },
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
    setOtherUsers: (state, action) => {
      state.otherUser = action.payload;
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
     setOnlineUser: (state, action) => {
      state.onlineUser = action.payload;
    },
     setSocket: (state, action) => {
      state.socket = action.payload;
    },
     setSearchUser: (state, action) => {
      state.searchUser = action.payload;
    },

  },
});

export const { setUserData, setOtherUsers, setSelectedUser,setOnlineUser,setSocket,setSearchUser } = userSlice.actions;

export default userSlice.reducer;
