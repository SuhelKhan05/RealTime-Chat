import React, { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import dp from "../assets/dp.png";
import {
  setOtherUsers,
  setUserData,
  setSelectedUser,
} from "../../redux/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { RiEmojiStickerLine } from "react-icons/ri";
import { LuPlus } from "react-icons/lu";
import { IoSend } from "react-icons/io5";
import EmojiPicker from "emoji-picker-react";
import SenderMessage from "./SenderMessage";
import ReceiverMessage from "./ReceiverMessage";
import axios from "axios";
import { serverUrl } from "../main";
import { useRef } from "react";
import { setMessageData } from "../../redux/messageSlice";
import { useEffect } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";

const MessageArea = () => {
  let { userData, otherUser, selectedUser, socket } = useSelector(
    (state) => state.user,
  );

  let { messageData } = useSelector((state) => state.message);
  let dispatch = useDispatch();

  const [showPicker, setShowPicker] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [frontendImage, setFrontendImage] = useState("");
  const [backendImage, setBackendImage] = useState("");

  let image = useRef();

  const handleSendMessage = async (e) => {
    e.preventDefault();
    console.log("clicked");
    try {
      let formData = new FormData();
      formData.append("message", input);
      if (backendImage) {
        formData.append("image", backendImage);
      }
      let result = await axios.post(
        `${serverUrl}/api/user/send/${selectedUser._id}`,
        formData,
        { withCredentials: true },
      );
      console.log("Result from backend:", result.data);

      const safeMessages = Array.isArray(messageData) ? messageData : [];
      dispatch(setMessageData([...safeMessages, result.data]));
      setInput("");
      setFrontendImage(null);
      setBackendImage(null);
      console.log(result);
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleImage = (e) => {
    let file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleChat = async () => {
    try {
      const result = await axios.delete(
        `${serverUrl}/api/user/clearChat/${selectedUser._id}`,
        { withCredentials: true },
      );
      console.log(result);
      console.log("clear chat successfully");
      dispatch(setMessageData([]));
      setOpen(!open);
    } catch (error) {
      console.log(error);
    }
  };

  const onEmojiClick = (emojiData) => {
    setInput((prevInput) => prevInput + emojiData.emoji);
  };

  useEffect(() => {
    socket.on("newMessage", (mess) => {
      dispatch(setMessageData([...messageData, mess]));
    });
    return () => socket.off("newMessage");
  }, [messageData, setMessageData]);

  const removeEmoji = useRef();
  const removeEmojiBox = () => {
    removeEmoji.current.setShowPicker(!showPicker);
  };

  return (
    <div
      className={`lg:w-[70%] w-full h-screen bg-[#ECE5DD] chat-bg ${
        selectedUser ? "flex" : "hidden"
      } lg:flex flex-col border-l-2 border-[#61e993] relative overflow-hidden`}
      ref={removeEmoji}
    >
      {selectedUser ? (
        <>
          <div
            className="w-full h-[70px] bg-slate-50 rounded-b-[10px]
 shadow-gray-400 shadow-lg flex items-center px-[20px] gap-5 z-10  "
          >
            <div onClick={() => dispatch(setSelectedUser(null))}>
              <IoIosArrowRoundBack
                size={30}
                className=" bg-[#61e993] rounded-full text-white font-extrabold cursor-pointer "
              />
            </div>
            <div
              className="overflow-hidden w-[50px] h-[50px] rounded-full
 flex justify-center items-center shadow-lg shadow-gray-500 bg-white"
            >
              <img
                src={selectedUser?.image || dp}
                alt=""
                className=" h-[100%]"
              />
            </div>
            <h1 className="font-semibold text-gray-800 text-[20px]">
              {selectedUser?.name?.charAt(0).toUpperCase() +
                selectedUser?.name?.slice(1) ||
                selectedUser?.userName?.charAt(0).toUpperCase() +
                  selectedUser?.userName?.slice(1)}
            </h1>

            <div
              className="ml-auto block lg:block cursor-pointer"
              onClick={() => setOpen(!open)}
            >
              {" "}
              {!open && <BsThreeDotsVertical size={22} />}
            </div>

            {open && (
              <div className="flex items-center justify-between gap-3 cursor-pointer">
                <span
                  onClick={() => handleChat()}
                  className="font-bold cursor-pointer"
                >
                  Clear chat{" "}
                </span>
                <RxCross2 size={18} onClick={() => setOpen(!open)} />
              </div>
            )}
          </div>

          {showPicker && (
            <div
              className="absolute bottom-[75px] left-2 
  right-2 sm:right-auto sm:w-[500px] w-auto 
  max-h-[500px] z-50 shadow-xl rounded-lg 
  overflow-hidden bg-white"
            >
              <div className="flex justify-end p-2 border-b">
                <button
                  onClick={() => setShowPicker(false)}
                  className="text-gray-600 hover:text-black text-xl font-bold"
                >
                  ✖
                </button>
              </div>

              <EmojiPicker
                width="100%"
                height="350px"
                onEmojiClick={onEmojiClick}
              />
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-4">
            {messageData &&
              messageData?.map((mess) =>
                mess.sender == userData._id ? (
                  <SenderMessage image={mess.image} message={mess.message} />
                ) : (
                  <ReceiverMessage image={mess.image} message={mess.message} />
                ),
              )}
          </div>

          <div
            className=" w-full px-2 lg:px-4 
          pb-3 pt-2 bg-[#ECE5DD] shrink-0"
          >
            <div className="flex items-center gap-2 max-w-full">
              <form
                className="flex-1 h-[55px] lg:h-[60px] bg-white rounded-full flex items-center shadow-md px-2 overflow-hidden"
                onSubmit={handleSendMessage}
              >
                <img
                  src={frontendImage}
                  alt=""
                  className="w-40 absolute bottom-[100px] right-[40%] rounded-lg shadow-lg shadow-gray-400"
                />

                <div className="flex gap-3 px-2 items-center text-gray-500">
                  <LuPlus
                    size={22}
                    className="cursor-pointer hover:text-gray-800"
                    onClick={() => image.current.click()}
                  />
                  <RiEmojiStickerLine
                    size={22}
                    className="cursor-pointer hover:text-gray-800"
                    onClick={() => setShowPicker(!showPicker)}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 bg-transparent outline-none text-[16px] lg:text-[18px] px-2"
                  onChange={(e) => setInput(e.target.value)}
                  value={input}
                />

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  ref={image}
                  onChange={handleImage}
                />

                {(input.trim() || frontendImage) && (
                  <button
                    type="submit"
                    className="hidden lg:flex bg-[#61e993] h-[45px] w-[45px] rounded-full items-center justify-center text-white shadow-sm"
                  >
                    <IoSend size={18} className="ml-1" />
                  </button>
                )}
              </form>

              {(input.trim() || frontendImage) && (
                <button
                  onClick={handleSendMessage}
                  className="lg:hidden flex bg-[#61e993] h-[50px] w-[50px] min-w-[50px] rounded-full items-center justify-center text-white shadow-lg"
                >
                  <IoSend size={20} className="ml-1" />
                </button>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="w-full h-full flex justify-center flex-col items-center">
          <h1 className="font-bold text-gray-700 text-[50px]">
            Welcome to Chatly
          </h1>
          <span className="font-semibold text-gray-700 text-[30px]">
            Chat Friendly...
          </span>
        </div>
      )}
    </div>
  );
};

export default MessageArea;
