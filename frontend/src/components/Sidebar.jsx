import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import dp from "../assets/dp.png";
import { FaSearch } from "react-icons/fa";

import { ImCross } from "react-icons/im";
import { BiLogOut } from "react-icons/bi";
import axios from "axios";
import { serverUrl } from "../main";
import {
  setSelectedUser,
  setOtherUsers,
  setUserData,
  setSearchUser,
} from "../../redux/userSlice";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  let { userData, otherUser, selectedUser, onlineUser, searchUser } =
    useSelector((state) => state.user);
  const [search, setSearch] = useState(false);
  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async (e) => {
    e.preventDefault();
    console.log("clicked");
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      console.log("logOut successfully");
      navigate("/login");
      dispatch(setUserData(null));
      dispatch(setOtherUsers(null));
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/user/search?query=${input}`,
        { withCredentials: true },
      );

      dispatch(setSearchUser(result.data));
    } catch (error) {
      console.log(error.meassage);
    }
  };
  useEffect(() => {
    if (input) {
      handleSearch();
    }
  }, [input]);
  return (
    <div
      className={`lg:w-[30%] w-full h-full bg-[#ffffff]  lg:block ${!selectedUser ? "block" : "hidden"}  overflow-hidden relative`}
    >
      <div
        className="overflow-hidden w-[50px] h-[50px] rounded-full flex justify-center 
           items-center shadow-lg shadow-gray-500 bg-[#61e993] mt-2.5 cursor-pointer 
           fixed bottom-5 left-2.5 hover:shadow-inner  "
        onClick={handleLogout}
      >
        <BiLogOut
          size={30}
          className="text-white font-extrabold text-center mr-[6px]"
        />
      </div>

      {input.length > 0 && (
        <div
          className=" absolute flex w-full h-full overflow-y-auto flex-col gap-2.5 top-[305px] bg-white z-[150]
           items-center pt-[20px] "
        >
          {searchUser?.map((user) => (
            <div
              className="w-[95%] h-[70px] flex  items-center gap-5
               bg-white   cursor-pointer hover:bg-[#93f1b7] border-b-2 border-gray-400  "
              onClick={() => {
                dispatch(setSelectedUser(user));
                setInput("");
                setSearch(false);
              }}
            >
              <div
                className="overflow-hidden w-[60px] h-[60px] rounded-full
                       flex justify-center items-center shadow-lg shadow-gray-500  bg-white"
              >
                <img src={user.image || dp} alt="" className=" h-[100%]" />
              </div>
              <h1 className="font-semibold text-gray-800 text-[20px]">
                {user.name || user.userName}
              </h1>
            </div>
          ))}
        </div>
      )}

      <div
        className=" w-full h-[300px] bg-[#61e993] rounded-b-[30%]
       shadow-gray-400 shadow-lg flex flex-col  justify-center px-[20px]"
      >
        <div>
          <h1 className="text-white font-bold text-[25px]"> Chatly</h1>
          <div className="w-full flex justify-between items-center  ">
            <h1 className="text-gray-800 font-bold text-[25px]">
              {" "}
              Hii ,{" "}
              {userData?.name?.charAt(0).toUpperCase() + userData?.name?.slice(1) ||
              userData?.userName?.charAt(0).toUpperCase() + userData?.userName?.slice(1) }
            </h1>
            <div
              className="overflow-hidden w-[60px] h-[60px] rounded-full flex 
             cursor-pointer justify-center items-center shadow-lg shadow-gray-500 bg-white"
              onClick={() => navigate("/profile")}
            >
              <img src={userData?.image || dp} alt="" className=" h-[100%]" />
            </div>
          </div>
        </div>
        <div
          className="w-full flex items-center gap-[20px]"
          onClick={handleSearch}
        >
          {!search && (
            <div
              className="overflow-hidden w-[50px] h-[50px] rounded-full flex justify-center 
           items-center shadow-lg shadow-gray-500 bg-white mt-2.5 cursor-pointer"
              onClick={() => setSearch(true)}
            >
              <FaSearch className="w-[20px] h-[20px]" />
            </div>
          )}

          {search && (
            <form
              className="w-full  h-[50px]  shadow-lg shadow-gray-500 bg-white 
            flex items-center gap-[10px] mt-1 rounded-full overflow-hidden px-5 relative "
            >
              <FaSearch />

              <input
                className="w-full h-full p-[10px] outline-none border-0 text-[17px] "
                type="text"
                placeholder="search users..."
                onChange={(e) => setInput(e.target.value)}
                value={input}
              />
              <ImCross
                className="w-[15px] h-[15px] cursor-pointer "
                onClick={() => {
                  setSearch(false);
                  setInput("");
                }}
              />
            </form>
          )}
          {!search &&
            otherUser?.map(
              (user) =>
                onlineUser?.includes(user._id) && (
                  <div
                    key={user._id}
                    className="flex flex-col items-center mt-7"
                    onClick={() => dispatch(setSelectedUser(user))}
                  >
                    <div className="relative rounded-full shadow-lg shadow-gray-500 bg-white mt-2">
                      <div
                        className="overflow-hidden w-[50px] h-[50px] rounded-full 
              flex justify-center items-center cursor-pointer"
                      >
                        <img
                          src={user.image || dp}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <span className="w-3 h-3 rounded-full bg-[#3aff20] absolute right-0 bottom-0"></span>
                    </div>

                    <span className="mt-1 text-sm  font-bold">{user.name||user.userName}</span>
                  </div>
                ),
            )}
        </div>
      </div>
      <div className=" w-full h-[60vh] overflow-auto flex flex-col gap-5 px-4">
        {otherUser?.map((user) => (
          <div
            className="w-95% h-[60px] flex justify-start items-center gap-5
               bg-white mt-4 shadow-lg shadow-gray-500 rounded-full cursor-pointer hover:bg-[#93f1b7] "
            onClick={() => dispatch(setSelectedUser(user))}
          >
            <div
              className="overflow-hidden w-[60px] h-[60px] rounded-full
                       flex justify-center items-center shadow-lg shadow-gray-500  bg-white"
            >
              <img src={user.image || dp} alt="" className=" h-[100%]" />
            </div>
            <h1 className="font-semibold text-gray-800 text-[20px]">
              {user.name || user.userName}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
