import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import getCurrentUser from "./customHooks/getCurresntUser";
import getOtheruser from "./customHooks/getOtheruser";
import Profile from "./pages/Profile";
import Home from "./pages/Home";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import io from "socket.io-client";
import { serverUrl } from "./main";
import { setOnlineUser, setSocket } from "../redux/userSlice";

const App = () => {
  getCurrentUser();
  getOtheruser();
  const { userData, socket, onlineUser } = useSelector((state) => state.user);
  let dispatch=useDispatch();

  useEffect(() => {
    if(userData){
    const socketio = io(`${serverUrl}`, {
      query: {
        userId: userData?._id,
      }
    });
    dispatch(setSocket(socketio));
    socketio.on("getOnlineUsers",(users)=>{
      dispatch(setOnlineUser(users))
    });
    
    return ()=> socketio.close()
  }
  else{
    if(socket){
      socket.close();
      dispatch(setOnlineUser(null))
    }
  }

  }, [userData]);

  
  return (
    <Routes>
      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/login" />}
      />
      <Route
        path="/profile"
        element={userData ? <Profile /> : <Navigate to="/signup" />}
      />
      <Route
        path="/login"
        element={!userData ? <Login /> : <Navigate to="/" />}
      />
      <Route
        path="/signup"
        element={!userData ? <Signup /> : <Navigate to="/profile"/>}
      />
    </Routes>
  );
};

export default App;
