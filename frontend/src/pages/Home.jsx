import React from "react";
import Sidebar from "../components/Sidebar";
import MessageArea from "../components/MessageArea";
import getMessage from "../customHooks/getMessage";
import { useSelector } from "react-redux";

const Home = () => {
  let { messageData } = useSelector((state) => state.message);

  getMessage();

  return (
    <div className="w-full flex h-screen overflow-hidden">
      <Sidebar />
      <MessageArea />
    </div>
  );
};

export default Home;