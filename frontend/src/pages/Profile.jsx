import React, { useRef } from "react";
import dp from "../assets/dp.png";
import { IoCameraOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { serverUrl } from "../main";
import { setUserData } from "../../redux/userSlice";
import { FadeLoader } from "react-spinners";
import axios from "axios";
import getCurrentUser from "../customHooks/getCurresntUser";

const Profile = () => {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [name, SetName] = useState(userData.name || "");
  const [frontendImage, SetFrontendImage] = useState(userData.image || dp);
  const [backendImage, SetBackendImage] = useState(null);
  const [loading, setLoading] = useState(false);
  let image = useRef();
  const dispatch = useDispatch();

  const handleImage = (e) => {
    let file = e.target.files?.[0];
    if(!file) return;
    SetBackendImage(file);
    SetFrontendImage(URL.createObjectURL(file));
  };

  const handleProfie = async (e) => {
    e.preventDefault();
    console.log("clicked");
     setLoading(true);
    try {
     
      let formData = new FormData();
      formData.append("name", name);
      if (backendImage) {
        formData.append("image", backendImage);
      }

      let result = await axios.put(`${serverUrl}/api/user/profile`, formData, {withCredentials: true});
      setLoading(false);
      console.log(result);
      dispatch(setUserData(result.data));
     
       navigate("/");
    } catch (error) {
      setLoading(false);
      console.log(error.message);
      console.log(error.response?.data);
    }
  };

  return (
    <div className="w-full h-[100vh] bg-[#ECE5DD] flex  flex-col items-center justify-center gap-[20px]">
      <div
        onClick={() => {
          navigate("/");
        }}
      >
        <IoIosArrowRoundBack
          size={35}
          className="fixed top-[20px] left-[20px]  
             bg-[#61e993] rounded-full text-white font-extrabold cursor-pointer "
        />
      </div>

      <div
        className=" rounded-full border-4 border-[#61e993] bg-white  shadow-black shadow-lg relative"
        onClick={() => image.current.click()}
      >
        <div className="overflow-hidden w-[200px] h-[200px] rounded-full flex justify-center items-center shadow-lg shadow-gray-400">
          <img src={frontendImage} alt="" className=" h-[100%]" />
        </div>
        <IoCameraOutline className=" absolute bottom-4 right-5 text-gray-700 w-[28px] h-[28px] cursor-pointer" />
      </div>
      <form
        onSubmit={handleProfie}
        className="w-[95%]  max-w-[500px] flex flex-col gap-[20px]  items-center  justify-center"
      >
        <input
          type="file"
          accept="image/*"
          ref={image}
          hidden
          onChange={handleImage}
        />

        <input
          type="text"
          placeholder="Enter your name"
          className="w-[90%] h-[50px] outline-none  border-2 border-[#61e993] 
        px-[20px] py-[10px] bg-white rounded-lg  shadow-gray-400 shadow-lg  text-gray-700 text-[19px]"
          onChange={(e) => SetName(e.target.value)}
          value={name}
        />

        <input
          type="text"
          readOnly
          className="w-[90%] h-[50px] outline-none  border-2 border-[#61e993] 
        px-[20px] py-[10px] bg-white rounded-lg  shadow-gray-400 shadow-lg  text-gray-400 text-[19px]"
          value={userData?.userName}
        />

        <input
          type="email"
          readOnly
          className="w-[90%] h-[50px] outline-none  border-2 border-[#61e993] 
            px-[20px] py-[10px] bg-white rounded-lg  shadow-gray-400 shadow-lg  text-gray-400 text-[19px]"
          value={userData?.email}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-[200px] mt-[20px] py-[10px] bg-[#61e993] rounded-2xl 
         shadow-gray-400 shadow-lg text-[20px] hover:shadow-inner text-white font-bold 
         flex items-center justify-center"
        >
          {loading ? (
            <FadeLoader
              color="#ffffff"
              height={8}
              width={3}
              radius={1}
              margin={-2}
              speedMultiplier={1}
              size={20}
            />
          ) : (
            "Save Profile"
          )}
        </button>
      </form>
    </div>
  );
};
<IoCameraOutline />;
export default Profile;
