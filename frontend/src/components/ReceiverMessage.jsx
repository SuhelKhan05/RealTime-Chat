import React from "react";
import dp from "../assets/dp.png";
import { useRef } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const ReceiverMessage = ({ image, message }) => {
  let scroll = useRef();

  useEffect(() => {
    scroll.current.scrollIntoView({ behaviour: "smooth" });
  }, [message, image]);

  const handleImageScroll = () => {
    scroll.current.scrollIntoView({ behaviour: "smooth" });
  };

  let { userData, otherUser, selectedUser, socket } = useSelector(
    (state) => state.user,
  );

  return (
    <div className="flex items-start">
      <div
        className="overflow-hidden w-[30px] h-[30px] rounded-full 
           flex justify-center items-center shadow-lg shadow-gray-500 mr-2
          bg-white cursor-pointer"
      >
        <img src={selectedUser.image || dp} alt="" className=" h-[100%]" />
      </div>

      <div
        className=" w-fit max-w-[500px] bg-slate-50 px-3 py-[4px]
            rounded-tl-none rounded-xl left-0 relative shadow-lg
            text-[19px] shadow-gray-400 gap-[10px] flex flex-col mb-3 "
        ref={scroll}
      >
        {image && (
          <img
            src={image}
            alt=""
            className="w-[150px] rounded-lg"
            onLoad={handleImageScroll}
          />
        )}
        {message && <span>{message}</span>}
      </div>
    </div>
  );
};

export default ReceiverMessage;
